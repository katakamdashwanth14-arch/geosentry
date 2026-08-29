export default function Architecture() {
  const boxStyle = (color = "#10b981") => ({
    border: `2px solid ${color}`,
    borderRadius: "10px",
    padding: "12px 20px",
    textAlign: "center",
    background: `${color}18`,
    color: "#f8fafc",
    fontWeight: "bold",
    fontSize: "0.95rem",
    minWidth: "180px",
  });

  const arrow = (
    <div style={{ display: "flex", justifyContent: "center", margin: "4px 0" }}>
      <span style={{ color: "#64748b", fontSize: "1.4rem" }}>▼</span>
    </div>
  );

  const hline = <div style={{ width: "2px", background: "#334155", height: "24px", margin: "0 auto" }} />;

  return (
    <main style={{ padding: "32px", color: "#f8fafc", overflowY: "auto" }}>
      <p style={{ color: "#10b981", fontWeight: "bold", letterSpacing: "1px", fontSize: "0.8rem" }}>SYSTEM DESIGN</p>
      <h1 style={{ margin: "0 0 8px 0" }}>Platform Architecture</h1>
      <p style={{ color: "#94a3b8", marginBottom: "40px" }}>
        End-to-end data pipeline from satellite acquisition to authorized emergency response.
      </p>

      {/* TOP: GEOSENTRY Header */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ ...boxStyle("#10b981"), background: "#10b98130", padding: "16px 32px", fontSize: "1.1rem" }}>
          🛰️ GEOSENTRY<br />
          <span style={{ fontSize: "0.8rem", fontWeight: "normal", color: "#94a3b8" }}>AI Landslide Early Warning Platform</span>
        </div>
        {arrow}

        {/* DATA ACQUISITION */}
        <div style={{ ...boxStyle("#3b82f6"), minWidth: "220px" }}>📡 Data Acquisition</div>
        {arrow}

        {/* 3 DATA SOURCES */}
        <div style={{ display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { title: "🌧️ Weather Data", color: "#3b82f6", items: ["Rainfall", "Temperature", "Humidity", "Forecast"] },
            { title: "🛰️ Satellite Data", color: "#8b5cf6", items: ["SAR", "Optical", "Deformation", "Land Change"] },
            { title: "⛰️ Terrain Data", color: "#f59e0b", items: ["DEM", "Slope", "Aspect", "Elevation"] },
          ].map(({ title, color, items }) => (
            <div key={title} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ ...boxStyle(color), minWidth: "160px" }}>{title}</div>
              <div style={{ marginTop: "8px", border: `1px solid ${color}40`, borderRadius: "8px", padding: "10px 14px", background: `${color}10`, minWidth: "140px" }}>
                {items.map(item => (
                  <div key={item} style={{ color: "#94a3b8", fontSize: "0.85rem", padding: "2px 0" }}>• {item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {arrow}

        {/* DATA PROCESSING */}
        <div style={{ ...boxStyle("#6366f1"), minWidth: "220px" }}>⚙️ Data Processing & Quality Control</div>
        {arrow}

        {/* 3 FEATURE GROUPS */}
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { title: "Weather Features", color: "#3b82f6" },
            { title: "Terrain Features", color: "#f59e0b" },
            { title: "Satellite Features", color: "#8b5cf6" },
          ].map(({ title, color }) => (
            <div key={title} style={{ ...boxStyle(color), minWidth: "150px", fontSize: "0.85rem" }}>{title}</div>
          ))}
        </div>
        {arrow}

        {/* AI/ML ENGINE */}
        <div style={{ ...boxStyle("#ef4444"), minWidth: "220px", background: "#ef444420", fontSize: "1rem" }}>
          🤖 AI / ML Risk Engine
        </div>
        {arrow}

        {/* RISK SCORE + CONFIDENCE */}
        <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ ...boxStyle("#10b981"), minWidth: "150px" }}>
            📊 Risk Score<br /><span style={{ fontSize: "1.4rem" }}>0–100</span>
          </div>
          <div style={{ ...boxStyle("#f59e0b"), minWidth: "150px" }}>
            🎯 Confidence<br /><span style={{ fontSize: "1.4rem" }}>0–1</span>
          </div>
        </div>
        {arrow}

        {/* RISK FUSION ENGINE */}
        <div style={{ ...boxStyle("#6366f1"), minWidth: "220px" }}>🔀 Risk Fusion Engine</div>
        {arrow}

        {/* GREEN / ORANGE / RED */}
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ ...boxStyle("#22c55e"), minWidth: "130px", textAlign: "center" }}>
            🟢 GREEN<br /><span style={{ fontSize: "0.8rem", fontWeight: "normal", color: "#86efac" }}>Monitor</span>
          </div>
          <div style={{ ...boxStyle("#f97316"), minWidth: "130px", textAlign: "center" }}>
            🟠 ORANGE<br /><span style={{ fontSize: "0.8rem", fontWeight: "normal", color: "#fdba74" }}>Verify</span>
          </div>
          <div style={{ ...boxStyle("#ef4444"), minWidth: "130px", textAlign: "center" }}>
            🔴 RED<br /><span style={{ fontSize: "0.8rem", fontWeight: "normal", color: "#fca5a5" }}>Critical</span>
          </div>
        </div>
        {arrow}

        {/* FIELD VALIDATOR + INCIDENT ENGINE */}
        <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <div style={{ ...boxStyle("#f97316"), minWidth: "160px", fontSize: "0.85rem" }}>
              🧑‍🌾 Field Validator<br />Citizen Reports
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <div style={{ ...boxStyle("#ef4444"), minWidth: "160px", fontSize: "0.85rem" }}>
              🚨 Incident Engine
            </div>
          </div>
        </div>
        {arrow}

        {/* EMERGENCY WORKFLOW */}
        <div style={{ ...boxStyle("#ef4444"), background: "#ef444430", minWidth: "240px", fontSize: "1rem" }}>
          🆘 Emergency Workflow
        </div>
        {arrow}

        {/* AUTHORIZED RESPONSE */}
        <div style={{ ...boxStyle("#10b981"), background: "#10b98130", minWidth: "240px", fontSize: "1rem", marginBottom: "40px" }}>
          ✅ Authorized Emergency Response
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "10px", flexWrap: "wrap" }}>
            {["🏥 Hospitals", "🚒 NDRF", "📱 SMS Alerts", "📻 Broadcast"].map(tag => (
              <span key={tag} style={{ background: "#10b98120", border: "1px solid #10b98140", padding: "4px 10px", borderRadius: "20px", fontSize: "0.78rem", color: "#6ee7b7" }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

