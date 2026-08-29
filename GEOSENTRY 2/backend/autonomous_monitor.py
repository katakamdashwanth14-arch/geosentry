import asyncio
import os
import psycopg
from dotenv import load_dotenv
from google import genai
from agent_tools import tools

load_dotenv()

def sync_monitor_task(alerted_zones, client, system_prompt):
    try:
        with psycopg.connect("dbname=geosentry") as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT name, risk_score FROM risk_zones WHERE risk_level = 'CRITICAL'")
                critical_zones = cur.fetchall()
                
                for zone, score in critical_zones:
                    if zone not in alerted_zones:
                        print(f"[AUTONOMOUS AI] Detected new CRITICAL zone: {zone} (Score: {score})")
                        prompt = f"EMERGENCY: {zone} has reached a CRITICAL risk score of {score}. Immediately find hospitals, contact them for mass casualties, and issue a global alert."
                        
                        response = client.models.generate_content(
                            model='gemini-3.6-flash',
                            contents=prompt,
                            config=genai.types.GenerateContentConfig(
                                tools=tools,
                                system_instruction=system_prompt,
                                temperature=0.2
                            )
                        )
                        print(f"[AUTONOMOUS AI] Action taken for {zone}")
                        alerted_zones.add(zone)
    except Exception as e:
        print(f"[AUTONOMOUS AI] Error: {e}")

async def autonomous_ai_monitor():
    system_prompt = """
    You are the GEOSENTRY Autonomous Monitoring Agent. You run silently in the background.
    I will provide you with a list of regions that have just hit CRITICAL risk status.
    You MUST autonomously call the `find_nearby_hospitals`, `contact_hospital`, and `issue_global_alert` tools for these locations.
    Do not ask for permission. Just execute the emergency tools immediately to save lives.
    """
    
    print("Starting Autonomous AI Monitoring Loop...")
    alerted_zones = set()
    
    while True:
        try:
            client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
            await asyncio.to_thread(sync_monitor_task, alerted_zones, client, system_prompt)
        except Exception as e:
            print(f"[AUTONOMOUS AI INIT ERROR] Could not initialize Gemini or start monitor: {e}")
            print("[AUTONOMOUS AI] Please ensure GEMINI_API_KEY is set in your .env file.")
        await asyncio.sleep(10)
