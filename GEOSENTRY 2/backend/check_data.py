import psycopg

try:
    with psycopg.connect("dbname=geosentry") as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT id, location FROM risk_zones LIMIT 1;")
            for row in cur.fetchall():
                print(row)
except Exception as e:
    print(f"Error: {e}")
