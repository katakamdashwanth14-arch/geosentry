import psycopg
import os
import time
from dotenv import load_dotenv
from google import genai
import sys

load_dotenv()

# We only run once for demonstration to not consume API limits infinitely
def run_agent():
    print("🤖 GEOSENTRY AI Agent Starting...")
    gemini_api_key = os.getenv("GEMINI_API_KEY")
    if not gemini_api_key:
        print("Error: GEMINI_API_KEY not found in .env")
        return
        
    client = genai.Client(api_key=gemini_api_key)
    
    try:
        with psycopg.connect("dbname=geosentry") as conn:
            with conn.cursor() as cur:
                # Find CRITICAL or HIGH zones
                cur.execute("SELECT id, name, risk_level, rainfall_level, population_exposed FROM risk_zones WHERE risk_level IN ('CRITICAL', 'HIGH') LIMIT 3")
                zones = cur.fetchall()
                
                if not zones:
                    print("✅ No critical zones currently detected. AI Agent resting.")
                    return
                
                for zone in zones:
                    zone_id, name, risk, rain, pop = zone
                    print(f"\n⚠️ Alert Triggered for {name} (Risk: {risk}, Rain: {rain}, Pop exposed: {pop})")
                    print("🧠 AI is analyzing data and generating an evacuation plan...")
                    
                    prompt = f"""
                    You are an emergency response AI for GEOSENTRY. 
                    Generate a short, urgent SMS alert (max 160 characters) for a landslide warning.
                    Zone Name: {name}
                    Risk Level: {risk}
                    Rainfall: {rain}
                    
                    The message must include clear instructions to evacuate.
                    """
                    
                    try:
                        response = client.models.generate_content(
                            model='gemini-3.6-flash',
                            contents=prompt,
                        )
                        msg = response.text.strip()
                        print(f"📱 GENERATED SMS:\n-------------------------\n{msg}\n-------------------------")
                    except Exception as e:
                        print(f"❌ AI Generation Failed: {e}")
                    
                    time.sleep(2)
                    
    except Exception as e:
        print(f"Database connection error: {e}")

if __name__ == "__main__":
    run_agent()
