import psycopg

try:
    with psycopg.connect("dbname=geosentry") as conn:
        with conn.cursor() as cur:
            cur.execute("""
                SELECT column_name, data_type 
                FROM information_schema.columns 
                WHERE table_name = 'risk_zones';
            """)
            for row in cur.fetchall():
                print(row)
except Exception as e:
    print(f"Error: {e}")
