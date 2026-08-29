import psycopg
from datetime import datetime

# North Eastern Region major locations
ner_zones = [
    ("Guwahati, Assam", 26.1445, 91.7362, 950000, 25.5),
    ("Cherrapunji, Meghalaya", 25.2702, 91.7323, 14816, 45.0),
    ("Gangtok, Sikkim", 27.3314, 88.6138, 100286, 35.5),
    ("Tawang, Arunachal Pradesh", 27.5861, 91.8594, 11202, 40.0),
    ("Shillong, Meghalaya", 25.5788, 91.8933, 143229, 32.0),
    ("Aizawl, Mizoram", 23.7271, 92.7176, 293416, 38.5),
    ("Kohima, Nagaland", 25.6586, 94.1053, 99039, 36.0),
    ("Imphal, Manipur", 24.8170, 93.9368, 268243, 20.0)
]

try:
    with psycopg.connect("dbname=geosentry") as conn:
        with conn.cursor() as cur:
            # First create the table if it doesn't exist (it should, but just in case)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS risk_zones (
                    id SERIAL PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    location GEOGRAPHY(POINT, 4326),
                    population_exposed INTEGER,
                    slope_degrees NUMERIC,
                    risk_score INTEGER DEFAULT 0,
                    risk_level VARCHAR(50) DEFAULT 'LOW',
                    rainfall_level VARCHAR(50) DEFAULT 'Low',
                    soil_moisture VARCHAR(50) DEFAULT 'Low',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """)

            for zone in ner_zones:
                name, lat, lng, pop, slope = zone
                
                # Check if zone exists
                cur.execute("SELECT id FROM risk_zones WHERE name = %s", (name,))
                if cur.fetchone():
                    continue

                cur.execute("""
                    INSERT INTO risk_zones (
                        name, location, population_exposed, slope_degrees, 
                        risk_score, risk_level, rainfall_level, soil_moisture
                    )
                    VALUES (%s, ST_SetSRID(ST_MakePoint(%s, %s), 4326), %s, %s, 0, 'LOW', 'Low', 'Low')
                """, (name, lng, lat, pop, slope))
                
        conn.commit()
    print("Successfully seeded North Eastern Region zones!")
except Exception as e:
    print(f"Error seeding database: {e}")
