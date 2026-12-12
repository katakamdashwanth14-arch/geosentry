# GeoSentry | Hazard Monitoring and Alerts

GeoSentry brings weather forecasts, historical risk and hazard reports into a single monitoring workflow. The backend exposes routes for checking local risk, generating alerts and listing active warnings.

## Follow a report

1. Inspect the request format for `/report_hazard` in `GEOSENTRY 2/backend/main.py`.
2. Compare `/risk` with `/historical_risk` and `/weather_forecast`.
3. Read `autonomous_monitor.py` for background checks and `agent_tools.py` for the agent’s operations.

## Development setup

The project lives in `GEOSENTRY 2`. Its `start.sh` expects a Python environment at `backend/venv`, installed backend dependencies, a configured database and frontend npm packages. Review the database setup scripts before using a test database.

Once configured, run `bash start.sh` inside that directory. Check http://localhost:8000/health before opening the frontend. Use test data and keep alert broadcasts disabled during demonstrations.
