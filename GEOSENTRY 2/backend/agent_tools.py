import psycopg
import os
from google import genai
from google.genai import types

def get_connection():
    return psycopg.connect("dbname=geosentry")

def get_top_risk_zones(limit: int = 5) -> str:
    """Returns the top risk zones prioritizing CRITICAL and HIGH regions in the North Eastern Region."""
    try:
        with get_connection() as conn:
            with conn.cursor() as cursor:
                cursor.execute("""
                    SELECT name, risk_level, risk_score, population_exposed 
                    FROM risk_zones 
                    ORDER BY risk_score DESC 
                    LIMIT %s
                """, (limit,))
                rows = cursor.fetchall()
                if not rows:
                    return "No risk zones found."
                
                result = "Priority Risk Zones:\n"
                for row in rows:
                    result += f"- {row[0]}: {row[1]} risk (Score {row[2]}), Population Exposed: {row[3]}\n"
                return result
    except Exception as e:
        return f"Database error: {e}"

def generate_broadcast_alert(zone_name: str) -> str:
    """Triggers an SMS/Push broadcast alert to field officials and citizens in a specific zone."""
    # In a real app this would trigger Twilio/FCM
    return f"SUCCESS: Emergency broadcast alert triggered for {zone_name}. Field officials and citizens have been notified via SMS and push notifications."

def get_evacuation_protocols(risk_level: str) -> str:
    """Fetches action plans and evacuation protocols based on the risk level (e.g. CRITICAL, HIGH, MODERATE, LOW)."""
    protocols = {
        "CRITICAL": "IMMEDIATE EVACUATION REQUIRED. Dispatch NDRF teams. Move all citizens to higher ground shelters. Close all roads in the zone.",
        "HIGH": "PREPARE FOR EVACUATION. Mobilize local SDRF. Warn vulnerable communities. Set up emergency camps.",
        "MODERATE": "Maintain vigil. Issue weather warnings to public. Keep emergency kits ready.",
        "LOW": "Normal monitoring. Conduct routine field checks."
    }
    return protocols.get(risk_level.upper(), "Standard monitoring protocols apply.")

# We declare the tools for the Gemini SDK
tools = [
    get_top_risk_zones,
    generate_broadcast_alert,
    get_evacuation_protocols
]

def find_nearby_hospitals(zone_name: str) -> str:
    """Finds hospitals near a specific high-risk zone."""
    hospitals = {
        "Guwahati": ["Guwahati Medical College Hospital (GMCH) [Lat: 26.1552, Lng: 91.7550]", "Nemcare Hospital [Lat: 26.1601, Lng: 91.7653]"],
        "Cherrapunji": ["Cherrapunjee CHC [Lat: 25.2905, Lng: 91.7103]", "Sohra Civil Hospital [Lat: 25.2980, Lng: 91.7145]"],
        "Gangtok": ["STNM Hospital [Lat: 27.3351, Lng: 88.6150]", "Manipal Central Referral Hospital [Lat: 27.3187, Lng: 88.5986]"],
        "Tawang": ["Tawang District Hospital [Lat: 27.5800, Lng: 91.8655]"],
    }
    
    found = hospitals.get(zone_name.split(",")[0], ["District General Hospital", "Red Cross Emergency Center"])
    return f"Nearby Hospitals for {zone_name}: " + ", ".join(found)

def contact_hospital(hospital_name: str, emergency_type: str, casualties: int = 0) -> str:
    """Simulates contacting a hospital to prepare for an emergency influx."""
    return f"SUCCESS: {hospital_name} has been contacted via emergency automated line. Prepared for {emergency_type}. Expected casualties reported: {casualties}."

tools.extend([find_nearby_hospitals, contact_hospital])

import requests
def issue_global_alert(zone_name: str, message: str) -> str:
    """Issues a global flashing emergency alert banner to the dashboards of all users. Use only when a situation is immediately dangerous and requires platform-wide attention."""
    try:
        req = {"zone": zone_name, "message": message, "severity": "CRITICAL"}
        res = requests.post("http://127.0.0.1:8000/broadcast_alert", json=req)
        return f"SUCCESS: Global platform alert issued for {zone_name}. Message: {message}"
    except Exception as e:
        return f"Failed to issue alert: {e}"

tools.append(issue_global_alert)
