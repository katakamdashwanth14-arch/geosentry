import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Circle,
  Popup,
  Marker,
  LayersControl,
  FeatureGroup,
  ZoomControl
} from "react-leaflet";
import L from "leaflet";



const riskColors = {
  CRITICAL: "#b42318",
  HIGH: "#c85d16",
  MODERATE: "#d4ad28",
  LOW: "#31805b",
};

function createMarkerIcon(level) {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: ${riskColors[level]};
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.35);
      "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function RiskMap() {
  const [riskZones, setRiskZones] = useState([]);
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    const fetchRisk = () => {
      fetch("http://127.0.0.1:8000/risk")
        .then((response) => response.json())
        .then((data) => {
          const zones = data.risk_zones.map((zone) => ({
            id: zone.id,
            name: zone.name,
            lat: zone.latitude,
            lng: zone.longitude,
            risk: zone.risk_score,
            level: zone.risk_level,
            population: zone.population_exposed,
            rainfall: zone.rainfall_level,
            soil: zone.soil_moisture,
            slope: `${zone.slope_degrees}°`,
          }));
          setRiskZones(zones);
          localStorage.setItem("risk_zones", JSON.stringify(zones));
        })
        .catch((error) => {
          console.error("GEOSENTRY API ERROR (Offline mode active):", error);
          const cached = localStorage.getItem("risk_zones");
          if (cached) setRiskZones(JSON.parse(cached));
        });
        
      // Fetch Hospitals
      fetch("http://127.0.0.1:8000/nearby_hospitals")
        .then(res => res.json())
        .then(data => setHospitals(data.hospitals))
        .catch(err => console.error(err));
    };

    fetchRisk();
    const intervalId = setInterval(fetchRisk, 60000); // Polling every 60s
    return () => clearInterval(intervalId);
  }, []);

  // Hospital Icon using DivIcon to avoid broken external links
  const hospitalIcon = new L.DivIcon({
    html: '<div style="font-size: 24px; text-shadow: 0 0 5px white;">🏥</div>',
    className: 'hospital-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15],
  });
  return (
    <MapContainer 
      center={[22.0, 79.0]} 
      zoom={5} 
      style={{ height: "100%", width: "100%", borderRadius: "12px" }}
      zoomControl={false}
    >
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="Terrain Map">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
        </LayersControl.BaseLayer>
        
        <LayersControl.BaseLayer name="Esri Satellite Imagery">
          <TileLayer 
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" 
            attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community" 
          />
        </LayersControl.BaseLayer>

        <LayersControl.Overlay checked name="SAR Ground Displacement (Interferometry)">
          <FeatureGroup>
            {/* Mock SAR Heatmap layers for Tawang/Cherrapunji which are critical */}
            <Circle center={[25.2905, 91.7103]} radius={2000} pathOptions={{ color: 'transparent', fillColor: '#ef4444', fillOpacity: 0.4 }} />
            <Circle center={[27.5800, 91.8655]} radius={3000} pathOptions={{ color: 'transparent', fillColor: '#ef4444', fillOpacity: 0.3 }} />
          </FeatureGroup>
        </LayersControl.Overlay>
      </LayersControl>

      <ZoomControl position="bottomright" />

      {riskZones.map((zone) => (
        <Circle
          key={`circle-${zone.id}`}
          center={[zone.lat, zone.lng]}
          radius={15000}
          pathOptions={{
            color: riskColors[zone.level],
            fillColor: riskColors[zone.level],
            fillOpacity: 0.18,
            weight: 2,
          }}
        />
      ))}

      {riskZones.map((zone) => (
        <Marker
          key={`zone-${zone.id}`}
          position={[zone.lat, zone.lng]}
          icon={createMarkerIcon(zone.level)}
        >
          <Popup>
            <div style={{ padding: "8px", minWidth: "200px" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#b42318" }}>
                {zone.name}
              </h3>
              <p style={{ margin: "4px 0", fontWeight: "bold" }}>
                Risk: {zone.level} ({zone.risk}/100)
              </p>
              <hr style={{ border: "0", borderTop: "1px solid #ccc", margin: "8px 0" }} />
              <p style={{ margin: "4px 0", fontSize: "0.9rem" }}>
                <strong>Rainfall:</strong> {zone.rainfall}
              </p>
              <p style={{ margin: "4px 0", fontSize: "0.9rem" }}>
                <strong>Soil Moisture:</strong> {zone.soil}
              </p>
              <p style={{ margin: "4px 0", fontSize: "0.9rem" }}>
                <strong>Slope:</strong> {zone.slope}
              </p>
              <p style={{ margin: "4px 0", fontSize: "0.9rem" }}>
                <strong>Exposed Pop:</strong> {zone.population.toLocaleString()}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}

      {hospitals && hospitals.map((hospital) => (
        <Marker
          key={`hospital-${hospital.id}`}
          position={[hospital.lat, hospital.lng]}
          icon={hospitalIcon}
        >
          <Popup>
            <div style={{ padding: "4px" }}>
              <h4 style={{ margin: "0 0 4px 0", color: "#16a34a" }}>🏥 {hospital.name}</h4>
              <p style={{ margin: "0", fontSize: "0.85rem" }}>{hospital.type}</p>
              <p style={{ margin: "4px 0 0 0", fontSize: "0.8rem", color: "#666" }}>Emergency Contact Active</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default RiskMap;