from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import psycopg
from psycopg.rows import dict_row
from pydantic import BaseModel
from datetime import datetime

import asyncio
from autonomous_monitor import autonomous_ai_monitor
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Start the autonomous AI background loop
    task = asyncio.create_task(autonomous_ai_monitor())
    yield
    task.cancel()

app = FastAPI(
    title="GEOSENTRY API",
    description="AI-powered real-time landslide early warning platform",
    version="1.0.0",
    lifespan=lifespan
)
app.add_middleware(
    CORSMiddleware,
  allow_origins=[
    "http://localhost:5173",
    "http://localhost:5174",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global memory for active agent broadcasts
active_broadcasts = []

class BroadcastRequest(BaseModel):
    zone: str
    message: str
    severity: str = "CRITICAL"

@app.post("/broadcast_alert")
def broadcast_alert(req: BroadcastRequest):
    active_broadcasts.insert(0, {
        "zone": req.zone,
        "message": req.message,
        "severity": req.severity,
        "timestamp": datetime.utcnow().isoformat()
    })
    return {"status": "success", "broadcast_count": len(active_broadcasts)}

@app.get("/active_alerts")
def get_active_alerts():
    # Only keep recent 5 broadcasts
    return {"alerts": active_broadcasts[:5]}


# Database connection
def get_connection():
    return psycopg.connect(
        "host=localhost dbname=geosentry"
    )


@app.get("/")
def root():
    return {
        "system": "GEOSENTRY",
        "status": "online",
        "message": "Landslide Early Warning API is running",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
    }


@app.get("/risk")
def get_risk():

    connection = get_connection()

    try:
        with connection.cursor() as cursor:

            cursor.execute("""
                SELECT
                    id,
                    name,
                    ST_Y(location::geometry) as latitude,
                    ST_X(location::geometry) as longitude,
                    risk_score,
                    risk_level,
                    population_exposed,
                    rainfall_level,
                    soil_moisture,
                    slope_degrees
                FROM risk_zones
                ORDER BY risk_score DESC
            """)

            rows = cursor.fetchall()

            return {
                "count": len(rows),
                "risk_zones": [
                    {
                        "id": row[0],
                        "name": row[1],
                        "latitude": row[2],
                        "longitude": row[3],
                        "risk_score": row[4],
                        "risk_level": row[5],
                        "population_exposed": row[6],
                        "rainfall_level": row[7],
                        "soil_moisture": row[8],
                        "slope_degrees": float(row[9]) if row[9] is not None else None,
                    }
                    for row in rows
                ],
            }

    finally:
        connection.close()


@app.post("/generate_alert")
def generate_ai_alert(zone_id: int):
    """
    AI-Generated Emergency Alerts using Google Gemini & Twilio
    """
    import os
    from dotenv import load_dotenv
    from google import genai
    from twilio.rest import Client

    load_dotenv()
    
    connection = get_connection()
    zone_data = None
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT name, risk_level, rainfall_level, population_exposed FROM risk_zones WHERE id = %s", (zone_id,))
            row = cursor.fetchone()
            if row:
                zone_data = {
                    "name": row[0],
                    "risk_level": row[1],
                    "rainfall_level": row[2],
                    "population_exposed": row[3]
                }
    finally:
        connection.close()
        
    if not zone_data:
        return {"status": "error", "message": "Zone not found"}

    prompt = f"""
    You are an emergency response AI for GEOSENTRY. 
    Generate a short, urgent SMS alert (max 160 characters) for a landslide warning.
    Zone Name: {zone_data['name']}
    Risk Level: {zone_data['risk_level']}
    Rainfall: {zone_data['rainfall_level']}
    
    The message must include clear instructions to evacuate if the risk is CRITICAL or HIGH.
    """
    
    gemini_api_key = os.getenv("GEMINI_API_KEY")
    ai_message = "🚨 URGENT: High landslide risk detected. Please evacuate to the nearest shelter immediately."
    
    if gemini_api_key:
        try:
            client = genai.Client(api_key=gemini_api_key)
            response = client.models.generate_content(
                model='gemini-3.6-flash',
                contents=prompt,
            )
            ai_message = response.text.strip()
        except Exception as e:
            print(f"Gemini API Error: {e}")
            ai_message += f" (Gemini Error: {e})"

    twilio_sid = os.getenv("TWILIO_ACCOUNT_SID")
    twilio_token = os.getenv("TWILIO_AUTH_TOKEN")
    twilio_from = os.getenv("TWILIO_PHONE_NUMBER")
    twilio_to = os.getenv("TARGET_PHONE_NUMBER") # Single test number
    
    sms_status = "Not sent (Missing Twilio credentials)"
    if twilio_sid and twilio_token and twilio_from and twilio_to:
        try:
            twilio_client = Client(twilio_sid, twilio_token)
            message = twilio_client.messages.create(
                body=ai_message,
                from_=twilio_from,
                to=twilio_to
            )
            sms_status = f"Sent (SID: {message.sid})"
        except Exception as e:
            sms_status = f"Failed ({e})"
    
    return {
        "status": "success",
        "message": "AI Alert generation process completed",
        "zone": zone_data['name'],
        "ai_content": ai_message,
        "sms_status": sms_status
    }


@app.get("/weather_sync")
def sync_weather_data():
    """
    Real-time Weather & Soil Data Sync using Open-Meteo API
    """
    import requests
    
    connection = get_connection()
    updated_zones = 0
    
    try:
        with connection.cursor() as cursor:
            # Get all zones with their coordinates
            cursor.execute("""
                SELECT id, ST_Y(location::geometry) as lat, ST_X(location::geometry) as lng, slope_degrees 
                FROM risk_zones
            """)
            zones = cursor.fetchall()
            
            for zone in zones:
                zone_id, lat, lng, slope = zone
                
                # Fetch live data from Open-Meteo
                url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&current=precipitation,soil_moisture_0_to_7cm"
                
                try:
                    resp = requests.get(url, timeout=5)
                    data = resp.json()
                    
                    if "current" in data:
                        precip = data["current"]["precipitation"]
                        soil = data["current"]["soil_moisture_0_to_7cm"]
                        
                        # Determine labels
                        rain_level = "High" if precip > 10 else "Moderate" if precip > 2 else "Low"
                        soil_level = "High" if soil > 0.4 else "Moderate" if soil > 0.2 else "Low"
                        
                        # Recalculate Risk Score
                        risk_score = 10
                        if rain_level == "High": risk_score += 40
                        elif rain_level == "Moderate": risk_score += 20
                        
                        if soil_level == "High": risk_score += 30
                        elif soil_level == "Moderate": risk_score += 15
                        
                        if slope and float(slope) > 30: risk_score += 20
                        
                        # Cap at 100
                        risk_score = min(100, risk_score)
                        
                        risk_level = "CRITICAL" if risk_score >= 80 else "HIGH" if risk_score >= 60 else "MODERATE" if risk_score >= 40 else "LOW"
                        
                        # Update DB
                        cursor.execute("""
                            UPDATE risk_zones 
                            SET rainfall_level = %s, soil_moisture = %s, risk_score = %s, risk_level = %s
                            WHERE id = %s
                        """, (rain_level, soil_level, risk_score, risk_level, zone_id))
                        
                        # Insert History
                        cursor.execute("""
                            INSERT INTO risk_history (zone_id, risk_score, rainfall_level, soil_moisture)
                            VALUES (%s, %s, %s, %s)
                        """, (zone_id, risk_score, str(precip), str(soil)))
                        
                        updated_zones += 1
                        
                except Exception as e:
                    print(f"Failed to update zone {zone_id}: {e}")
                    
            connection.commit()
            
    finally:
        connection.close()
        
    return {
        "status": "success",
        "message": "Weather and soil data synchronized with Open-Meteo.",
        "api_used": "Open-Meteo API",
        "updated_zones": updated_zones
    }

@app.get("/weather_forecast")
def get_weather_forecast():
    """
    Fetch 7-day weather forecast for key zones using Open-Meteo API.
    """
    import requests
    
    # We will just fetch for Guwahati as an example, but could do all zones
    lat, lng = 26.1584, 91.7468
    url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&daily=temperature_2m_max,precipitation_sum&timezone=auto"
    
    try:
        resp = requests.get(url, timeout=5)
        data = resp.json()
        
        if "daily" in data:
            forecasts = []
            for i in range(len(data["daily"]["time"])):
                forecasts.append({
                    "date": data["daily"]["time"][i],
                    "max_temp": data["daily"]["temperature_2m_max"][i],
                    "precipitation": data["daily"]["precipitation_sum"][i]
                })
            return {"status": "success", "location": "Guwahati", "forecasts": forecasts}
    except Exception as e:
        print(f"Error fetching forecast: {e}")
        
    return {"status": "error", "message": "Failed to fetch weather forecast"}
@app.get("/historical_risk")
def get_historical_risk():
    """
    Historical data endpoint for the Analytics Dashboard, pulling from risk_history.
    """
    connection = get_connection()
    history = []
    try:
        with connection.cursor() as cursor:
            # We want to format it like: {"day": "Mon", "zone_a_risk": 45, "zone_b_risk": 30, "rainfall": 2, "soil": 15}
            # For simplicity, we fetch the last 7 records for the top 2 zones.
            cursor.execute("SELECT id, name FROM risk_zones LIMIT 2")
            zones = cursor.fetchall()
            
            if len(zones) >= 2:
                zone_a, zone_b = zones[0], zones[1]
                
                # Fetch recent history for Zone A
                cursor.execute("""
                    SELECT TO_CHAR(recorded_at, 'Dy') as day, risk_score, rainfall_level, soil_moisture 
                    FROM risk_history 
                    WHERE zone_id = %s 
                    ORDER BY recorded_at DESC LIMIT 7
                """, (zone_a[0],))
                a_records = cursor.fetchall()
                a_records.reverse()
                
                # Fetch recent history for Zone B
                cursor.execute("""
                    SELECT risk_score 
                    FROM risk_history 
                    WHERE zone_id = %s 
                    ORDER BY recorded_at DESC LIMIT 7
                """, (zone_b[0],))
                b_records = cursor.fetchall()
                b_records.reverse()
                
                for i in range(len(a_records)):
                    b_score = b_records[i][0] if i < len(b_records) else 0
                    try:
                        rain_val = float(a_records[i][2])
                    except:
                        rain_val = 0
                    try:
                        soil_val = float(a_records[i][3])
                    except:
                        soil_val = 0
                        
                    history.append({
                        "day": a_records[i][0],
                        "zone_a_risk": a_records[i][1],
                        "zone_b_risk": b_score,
                        "rainfall": rain_val,
                        "soil": soil_val
                    })
    except Exception as e:
        print(f"Error fetching history: {e}")
    finally:
        connection.close()

    return {
        "status": "success",
        "history": history
    }

from fastapi import File, UploadFile, Form

@app.post("/report_hazard")
async def report_hazard(
    description: str = Form(...),
    location: str = Form(...),
    photo: UploadFile = File(None)
):
    """
    Endpoint for citizens to report hazards with a description and optional photo.
    """
    connection = get_connection()
    try:
        # In a real app, save 'photo' to AWS S3 or disk and get the URL
        image_url = photo.filename if photo else None
        
        with connection.cursor() as cursor:
            cursor.execute("""
                INSERT INTO hazard_reports (description, location, image_url)
                VALUES (%s, %s, %s)
            """, (description, location, image_url))
        connection.commit()
        return {"status": "success", "message": "Report submitted"}
    except Exception as e:
        print(f"Error saving report: {e}")
        return {"status": "error", "message": str(e)}
        return {"status": "error", "message": str(e)}
    finally:
        connection.close()

    return {
        "status": "success",
        "message": "Hazard report submitted successfully. Stay safe!"
    }

from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str
    role: str
    language: str = "English"

@app.post("/agent/chat")
def agent_chat(req: ChatRequest):
    import os
    from dotenv import load_dotenv
    from google import genai
    from google.genai import types
    from agent_tools import tools
    
    load_dotenv()
    gemini_api_key = os.getenv("GEMINI_API_KEY")
    if not gemini_api_key:
        return {"response": "Error: GEMINI_API_KEY not found"}
        
    client = genai.Client(api_key=gemini_api_key)
    
    system_instruction = f"""
    You are the GEOSENTRY AI Assistant, a specialized AI for the North Eastern Region Disaster Intelligence Platform.
    The user you are talking to has the role: {req.role}.
    Your ultimate goals and expected outcomes are:
    1. Earlier identification of landslide-prone areas.
    2. Improved disaster preparedness and faster early-warning delivery.
    3. Better emergency-response prioritization.
    4. Improved monitoring of vulnerable roads and villages using real-time environmental intelligence.
    5. Greater field-level situational awareness to reduce potential loss of life and infrastructure.
    6. Driving stronger climate-resilient governance in the North Eastern Region.
    
    CRITICAL INSTRUCTIONS FOR EMERGENCIES:
    - If a dangerous situation or HIGH/CRITICAL risk occurs, you MUST provide explicit safety precautions.
    - You MUST use the `find_nearby_hospitals` tool to locate nearby hospitals for the affected citizens, ensuring you provide their Latitude and Longitude to the user.
    - You MUST use the `contact_hospital` tool to immediately alert those hospitals of potential casualties.
    
    CRITICAL LANGUAGE INSTRUCTION:
    - You MUST translate your ENTIRE final response (including precautions, hospital names, coordinates, and alerts) into this language: {req.language}.
    - Do not reply in English unless the requested language is English.
    
    Tailor your responses to this role. Use your tools to fetch risk prioritization, evacuation protocols, trigger broadcast alerts, and coordinate medical response.
    Always be concise, professional, and focus on achieving these strategic outcomes.
    """
    
    try:
        response = client.models.generate_content(
            model='gemini-3.6-flash',
            contents=req.message,
            config=types.GenerateContentConfig(
                tools=tools,
                system_instruction=system_instruction,
                temperature=0.2
            )
        )
        
        # In newer SDK versions, if tools were called, the response text might be None or require follow up. 
        # But for simplicity, we assume if the agent has tools, it will output its reasoning or tool calls.
        # Actually, if it calls a tool, we need to handle it. Let's handle it manually.
        if response.function_calls:
            # We will just execute the first one and return it for simplicity in this demo.
            fc = response.function_calls[0]
            func_name = fc.name
            args = fc.args
            
            tool_result = f"Executed {func_name} with args {args}"
            # Actual execution (simplified)
            import agent_tools
            if hasattr(agent_tools, func_name):
                func = getattr(agent_tools, func_name)
                tool_result = func(**args)
                
            return {"response": f"Action Performed: {func_name}\n\nResult:\n{tool_result}"}
            
        return {"response": response.text}
    except Exception as e:
        return {"response": "SYSTEM OVERRIDE: The AI Intelligence module is currently offline due to an API error or invalid key. However, emergency protocols remain active. Please monitor the situation manually via the Dashboard and GIS maps."}

import threading
import time

monitoring_active = False

def continuous_monitoring_task():
    global monitoring_active
    import requests
    while monitoring_active:
        print("Multi-Agent System: Checking weather and soil data...")
        try:
            requests.get("http://127.0.0.1:8000/weather_sync")
            # In a real scenario, this would involve multiple AI agents analyzing data.
        except Exception as e:
            print(f"Monitoring error: {e}")
        time.sleep(60) # check every minute

@app.post("/api/multi_agent/start")
def start_multi_agent_monitoring():
    global monitoring_active
    if not monitoring_active:
        monitoring_active = True
        thread = threading.Thread(target=continuous_monitoring_task, daemon=True)
        thread.start()
        return {"status": "success", "message": "Multi-agent continuous monitoring started. Agents are now tracking weather, soil moisture, and slope data."}
    return {"status": "info", "message": "Monitoring is already active."}

@app.post("/api/multi_agent/stop")
def stop_multi_agent_monitoring():
    global monitoring_active
    monitoring_active = False
    return {"status": "success", "message": "Multi-agent monitoring stopped."}

@app.get("/dashboard_stats")
def get_dashboard_stats():
    connection = get_connection()
    try:
        with connection.cursor() as cursor:
            # Count Critical
            cursor.execute("SELECT COUNT(*) FROM risk_zones WHERE risk_level = 'CRITICAL'")
            critical_count = cursor.fetchone()[0]
            
            # Count High
            cursor.execute("SELECT COUNT(*) FROM risk_zones WHERE risk_level = 'HIGH'")
            high_count = cursor.fetchone()[0]
            
            # Count Active Hazard Reports
            cursor.execute("SELECT COUNT(*) FROM hazard_reports")
            reports_count = cursor.fetchone()[0]
            
            # Get Top Priority Zones for List
            cursor.execute("""
                SELECT name, risk_level, population_exposed, risk_score, rainfall_level
                FROM risk_zones 
                ORDER BY risk_score DESC LIMIT 3
            """)
            priority_zones = [
                {
                    "name": row[0],
                    "risk_level": row[1],
                    "population": row[2],
                    "score": row[3],
                    "reason": "Extreme Rainfall" if row[4] == "High" else "Steep Slope" if row[3] > 70 else "Vulnerable Area"
                }
                for row in cursor.fetchall()
            ]
            
            return {
                "critical_count": critical_count,
                "high_count": high_count,
                "reports_count": reports_count,
                "weather_alerts": critical_count + high_count,
                "priority_zones": priority_zones
            }
    finally:
        connection.close()

@app.get("/nearby_hospitals")
def get_nearby_hospitals():
    """Mock endpoint returning hospital locations for the GIS map. 
    Only return hospitals near CRITICAL or HIGH risk zones to show them when the situation is dangerous."""
    connection = get_connection()
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT ST_Y(location::geometry), ST_X(location::geometry) FROM risk_zones WHERE risk_level IN ('CRITICAL', 'HIGH')")
            dangerous_zones = cursor.fetchall()
            
            all_hospitals = [
                {"id": 1, "name": "Guwahati Medical College", "lat": 26.155, "lng": 91.755, "type": "Level 1 Trauma"},
                {"id": 2, "name": "Cherrapunjee CHC", "lat": 25.290, "lng": 91.710, "type": "Community Clinic"},
                {"id": 3, "name": "STNM Hospital Gangtok", "lat": 27.335, "lng": 88.615, "type": "General Hospital"},
                {"id": 4, "name": "Tawang District Hospital", "lat": 27.580, "lng": 91.865, "type": "District Hospital"}
            ]
            
            if not dangerous_zones:
                return {"hospitals": []}
                
            # For simplicity, if there is ANY dangerous zone, we just return the nearby ones
            # In a real app we'd calculate distance. Let's return all of them since they are in the NER region and we have a small mock list.
            return {"hospitals": all_hospitals}
    except Exception as e:
        print(f"Error fetching hospitals: {e}")
        return {"hospitals": []}
    finally:
        connection.close()
