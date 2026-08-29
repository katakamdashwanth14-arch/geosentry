import psycopg
import random
from datetime import datetime, timedelta

try:
    with psycopg.connect("dbname=geosentry") as conn:
        with conn.cursor() as cur:
            # Check if history is already populated
            cur.execute("SELECT COUNT(*) FROM risk_history")
            count = cur.fetchone()[0]
            if count == 0:
                cur.execute("SELECT id FROM risk_zones LIMIT 2")
                zones = cur.fetchall()
                if len(zones) >= 2:
                    zone_a, zone_b = zones[0][0], zones[1][0]
                    for i in range(7, 0, -1):
                        day = datetime.now() - timedelta(days=i)
                        
                        # Mock data for zone A
                        rain_a = random.randint(0, 50)
                        soil_a = random.randint(10, 80)
                        risk_a = min(100, 10 + rain_a + int(soil_a/2))
                        cur.execute(
                            "INSERT INTO risk_history (zone_id, risk_score, rainfall_level, soil_moisture, recorded_at) VALUES (%s, %s, %s, %s, %s)",
                            (zone_a, risk_a, str(rain_a), str(soil_a), day)
                        )
                        
                        # Mock data for zone B
                        rain_b = random.randint(0, 30)
                        soil_b = random.randint(10, 50)
                        risk_b = min(100, 10 + rain_b + int(soil_b/2))
                        cur.execute(
                            "INSERT INTO risk_history (zone_id, risk_score, rainfall_level, soil_moisture, recorded_at) VALUES (%s, %s, %s, %s, %s)",
                            (zone_b, risk_b, str(rain_b), str(soil_b), day)
                        )
        conn.commit()
    print("Seed complete.")
except Exception as e:
    print(f"Error: {e}")
