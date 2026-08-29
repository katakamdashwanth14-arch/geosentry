import psycopg
conn = psycopg.connect("dbname=geosentry")
cursor = conn.cursor()
cursor.execute("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'risk_zones';")
print(cursor.fetchall())
