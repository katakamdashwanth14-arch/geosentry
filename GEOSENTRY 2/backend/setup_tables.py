import psycopg

try:
    with psycopg.connect("dbname=geosentry") as conn:
        with conn.cursor() as cur:
            # Create risk_history table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS risk_history (
                    id SERIAL PRIMARY KEY,
                    zone_id INTEGER REFERENCES risk_zones(id),
                    risk_score INTEGER,
                    rainfall_level VARCHAR(50),
                    soil_moisture VARCHAR(50),
                    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """)
            # Create hazard_reports table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS hazard_reports (
                    id SERIAL PRIMARY KEY,
                    description TEXT,
                    location VARCHAR(255),
                    image_url TEXT,
                    status VARCHAR(50) DEFAULT 'pending',
                    reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """)
        conn.commit()
    print("Tables created successfully.")
except Exception as e:
    print(f"Error: {e}")
