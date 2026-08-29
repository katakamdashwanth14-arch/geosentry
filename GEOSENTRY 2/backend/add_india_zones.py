import psycopg

def add_zones():
    conn = psycopg.connect("dbname=geosentry")
    cursor = conn.cursor()
    
    new_zones = [
        ("Wayanad, Kerala", 76.0827, 11.6016, "CRITICAL", 95, 120000, "High"),
        ("Joshimath, Uttarakhand", 79.5660, 30.5506, "CRITICAL", 92, 16000, "High"),
        ("Shimla, Himachal Pradesh", 77.1734, 31.1048, "HIGH", 85, 200000, "High"),
        ("Mumbai-Pune Expressway", 73.4042, 18.7515, "HIGH", 78, 50000, "Moderate")
    ]
    
    for zone in new_zones:
        cursor.execute("SELECT id FROM risk_zones WHERE name = %s", (zone[0],))
        if not cursor.fetchone():
            cursor.execute("""
                INSERT INTO risk_zones (name, location, risk_level, risk_score, population_exposed, rainfall_level)
                VALUES (%s, ST_SetSRID(ST_MakePoint(%s, %s), 4326), %s, %s, %s, %s)
            """, zone)
        
    conn.commit()
    cursor.close()
    conn.close()
    print("All-India zones added successfully.")

if __name__ == "__main__":
    add_zones()
