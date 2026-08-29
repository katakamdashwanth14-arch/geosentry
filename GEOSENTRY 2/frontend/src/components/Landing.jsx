import { ShieldAlert, Users, HardHat, ArrowRight } from "lucide-react";
import { translations } from "../i18n";

export default function Landing({ onSelectRole, lang, setLang }) {
  const t = translations[lang] || translations.English;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg-color)", color: "var(--text-color)", padding: "20px" }}>
      
      <div style={{ position: "absolute", top: "20px", right: "20px" }}>
        <select 
          value={lang} 
          onChange={(e) => setLang(e.target.value)}
          style={{ background: "var(--card-bg)", color: "var(--text-color)", border: "1px solid rgba(255,255,255,0.1)", padding: "8px 12px", borderRadius: "8px", outline: "none" }}
        >
          {Object.keys(translations).map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <div style={{ textAlign: "center", maxWidth: "800px" }}>
        <ShieldAlert size={64} color="#10b981" style={{ marginBottom: "20px" }} />
        <h1 style={{ fontSize: "3rem", margin: "0 0 16px 0", letterSpacing: "2px" }}>GEOSENTRY</h1>
        <p style={{ fontSize: "1.2rem", color: "#94a3b8", marginBottom: "40px" }}>
          {t.subtitle || "AI-Powered Early Warning & Disaster Intelligence"}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          
          <button onClick={() => onSelectRole("Citizen")} style={{ background: "var(--card-bg)", border: "2px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "30px", cursor: "pointer", transition: "all 0.2s", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", color: "var(--text-color)" }} onMouseOver={e => e.currentTarget.style.borderColor = "#3b82f6"} onMouseOut={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
            <div style={{ background: "rgba(59, 130, 246, 0.1)", padding: "16px", borderRadius: "50%" }}>
              <Users size={32} color="#3b82f6" />
            </div>
            <h3 style={{ margin: 0, fontSize: "1.3rem" }}>Citizen Portal</h3>
            <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>Report hazards and view local alerts.</p>
            <ArrowRight size={20} color="#3b82f6" style={{ marginTop: "10px" }} />
          </button>

          <button onClick={() => onSelectRole("Field Officer")} style={{ background: "var(--card-bg)", border: "2px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "30px", cursor: "pointer", transition: "all 0.2s", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", color: "var(--text-color)" }} onMouseOver={e => e.currentTarget.style.borderColor = "#f59e0b"} onMouseOut={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
            <div style={{ background: "rgba(245, 158, 11, 0.1)", padding: "16px", borderRadius: "50%" }}>
              <HardHat size={32} color="#f59e0b" />
            </div>
            <h3 style={{ margin: 0, fontSize: "1.3rem" }}>Field Officer</h3>
            <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>Update site conditions and protocols.</p>
            <ArrowRight size={20} color="#f59e0b" style={{ marginTop: "10px" }} />
          </button>

          <button onClick={() => onSelectRole("District Administration")} style={{ background: "var(--card-bg)", border: "2px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "30px", cursor: "pointer", transition: "all 0.2s", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", color: "var(--text-color)" }} onMouseOver={e => e.currentTarget.style.borderColor = "#10b981"} onMouseOut={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
            <div style={{ background: "rgba(16, 185, 129, 0.1)", padding: "16px", borderRadius: "50%" }}>
              <ShieldAlert size={32} color="#10b981" />
            </div>
            <h3 style={{ margin: 0, fontSize: "1.3rem" }}>Administration</h3>
            <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>Monitor entire region and AI intelligence.</p>
            <ArrowRight size={20} color="#10b981" style={{ marginTop: "10px" }} />
          </button>

        </div>
      </div>
    </div>
  );
}
