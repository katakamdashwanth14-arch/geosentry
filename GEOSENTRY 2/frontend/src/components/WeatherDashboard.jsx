import { useState, useEffect } from "react";
import { CloudRain, Sun, Droplets, Mountain, Activity, Navigation, Radio } from "lucide-react";

export default function WeatherDashboard({ lang }) {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/risk")
      .then(res => res.json())
      .then(data => {
        setZones(data.risk_zones || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ color: "var(--text-color)" }}>Loading satellite & geotechnical data...</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
      {zones.map(zone => {
        // Generate deterministic mock geotechnical data based on risk score
        const score = zone.risk_score;
        const soilMoisture = Math.min(100, Math.floor(score * 0.9 + 20)); // E.g. score 85 -> 96%
        const slopeAngle = Math.floor((score / 100) * 20 + 25); // E.g. 25-45 degrees
        const displacement = score > 70 ? (score / 10).toFixed(1) : "0.0"; // mm/day SAR
        const seismic = score > 80 ? "1.2 M" : "None";
        const isCritical = score > 80;

        return (
          <div key={zone.id} style={{ background: 'var(--card-bg, #1e293b)', borderTop: isCritical ? '4px solid #ef4444' : '4px solid #3b82f6', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ margin: '0 0 16px 0', color: 'var(--text-color, #fff)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {zone.name}
              {zone.rainfall_level === 'High' ? <CloudRain color="#3b82f6" /> : <Sun color="#eab308" />}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', color: '#94a3b8', fontSize: '0.95rem' }}>
              
              <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                <strong style={{ color: '#cbd5e1', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Navigation size={14} /> Satellite Intel (SAR)
                </strong>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span>Ground Displacement</span>
                  <strong style={{ color: isCritical ? '#ef4444' : '#10b981' }}>{displacement} mm/day</strong>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Droplets size={16} /> Soil Moisture</span>
                <strong style={{ color: soilMoisture > 85 ? '#ef4444' : '#fff' }}>{soilMoisture}% Saturation</strong>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mountain size={16} /> Slope Gradient</span>
                <strong style={{ color: slopeAngle > 40 ? '#f97316' : '#fff' }}>{slopeAngle}°</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={16} /> Local Seismic</span>
                <strong>{seismic}</strong>
              </div>
              
            </div>
          </div>
        );
      })}
    </div>
  );
}
