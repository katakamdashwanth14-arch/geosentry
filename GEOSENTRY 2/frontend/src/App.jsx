import { useState, useEffect } from "react";
import RiskMap from "./components/RiskMap";
import AIAssistant from "./components/AIAssistant";
import {
  Shield,
  Map,
  AlertTriangle,
  Home,
  FileWarning,
  Users,
  Siren,
  Activity,
  LogOut,
  Menu,
  X,
  Navigation,
  Phone,
  BarChart3,
  Bot,
  Network,
  CloudLightning,
  WifiOff,
} from "lucide-react";

import "./App.css";
import { translations } from "./i18n";


function Sidebar({ role, activePage, setActivePage, onLogout, lang, isDarkMode, setIsDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang] || translations["English"];

  const citizenItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "risk", label: "Local Risk Map", icon: Map },
    { id: "ai", label: t.aiIntelligence || "AI Intelligence", icon: Bot },
    { id: "warnings", label: "Early Warnings", icon: AlertTriangle },
    { id: "report", label: t.reportHazard || "Field Reporting", icon: FileWarning },
    { id: "offline", label: "Offline Mode", icon: WifiOff },
  ];

  const adminItems = [
    { id: "dashboard", label: t.dashboard || "Dashboard", icon: Home },
    { id: "map", label: t.gisMapping || "GIS Mapping", icon: Map },
    { id: "ai", label: t.aiIntelligence || "AI Intelligence", icon: Bot },
    { id: "priority", label: t.riskPrioritization || "Risk Prioritization", icon: Siren },
    { id: "weather", label: t.weatherForecasts || "Geo Intelligence", icon: CloudLightning },
    { id: "reports", label: t.citizenReports || "Citizen Reports", icon: FileWarning },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "architecture", label: "System Architecture", icon: Network },
  ];

  const items = role.includes("Citizen") || role.includes("Field") ? citizenItems : adminItems;

  return (
    <>
      <button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`} style={{ background: 'var(--sidebar-bg, #064e3b)' }}>
        <div className="sidebar-brand">
          <div className="logo-small">
            <Shield size={22} />
          </div>
          <div>
            <strong>GEOSENTRY</strong>
            <span style={{ fontSize: '0.75rem' }}>{role}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {items.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => {
                setActivePage(item.id);
                setMobileOpen(false);
              }}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item" onClick={() => setIsDarkMode(!isDarkMode)} style={{ width: '100%', justifyContent: 'center', marginBottom: '8px', background: 'rgba(255,255,255,0.1)' }}>
            {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
          <button className="nav-item logout" onClick={onLogout}>
            <LogOut size={18} />
            Exit
          </button>
        </div>
      </aside>
      
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}

import HazardReportForm from "./components/HazardReportForm";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import WeatherDashboard from "./components/WeatherDashboard";
import Architecture from "./components/Architecture";

function Dashboard({ role, activePage, lang, setLang }) {
  
  if (activePage === "ai") {
    return (
      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">INTELLIGENCE PLATFORM</p>
            <h1>AI Assistant</h1>
            <p>Ask questions, analyze risk prioritization, and trigger automated alerts.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <select className="language-selector" value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              {Object.keys(translations).map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>
        <AIAssistant role={role} lang={lang} />
      </main>
    );
  }

  if (activePage === "report" || activePage === "reports") {
    const t = translations[lang] || translations.English;
    return (
      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">{t.citizenReports || "CITIZEN & FIELD REPORTING"}</p>
            <h1>{t.reportHazard || "Report a Hazard"}</h1>
            <p>Help GEOSENTRY understand what's happening on the ground in the NER.</p>
          </div>
        </div>
        <HazardReportForm lang={lang} />
      </main>
    );
  }

  if (activePage === "weather") {
    const t = translations[lang] || translations.English;
    return (
      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">ENVIRONMENTAL INTELLIGENCE</p>
            <h1>{t.weatherTitle || "Regional Weather Forecasts"}</h1>
            <p>Live meteorological data for risk zones across the North Eastern Region.</p>
          </div>
        </div>
        <WeatherDashboard lang={lang} />
      </main>
    );
  }

  if (activePage === "architecture") {
    return <Architecture />;
  }

  if (activePage === "analytics") {
    return (
      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">CLIMATE-RESILIENT GOVERNANCE</p>
            <h1>Strategic Outcomes & Analytics</h1>
            <p>Tracking GEOSENTRY's impact on disaster preparedness in the NER.</p>
          </div>
        </div>
        
        <div className="dashboard-grid">
          <div className="priority-card" style={{ gridColumn: 'span 2' }}>
            <div className="section-title">
              <div>
                <h2>Platform Outcomes Achieved</h2>
                <p>Alignment with project goals</p>
              </div>
              <Shield size={23} />
            </div>
            
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
              <li><strong>Earlier Identification:</strong> 8 NER zones currently monitored with real-time environmental intelligence.</li>
              <li><strong>Faster Early-Warning Delivery:</strong> Automated AI-driven SMS broadcast protocols operational.</li>
              <li><strong>Emergency-Response Prioritization:</strong> Dynamic risk scoring based on slope, rainfall, and soil moisture.</li>
              <li><strong>Field-Level Situational Awareness:</strong> Offline mobile support and citizen hazard reporting active.</li>
              <li><strong>Climate-Resilient Governance:</strong> Unified dashboard deployed for District Administrations and Disaster Authorities.</li>
            </ul>
          </div>
        </div>
        
        <div style={{ marginTop: '30px' }}>
          <AnalyticsDashboard />
        </div>
      </main>
    );
  }
  
  if (activePage === "map" || activePage === "risk") {
    return (
      <main className="page-content" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <div className="page-heading">
          <div>
            <p className="eyebrow">REAL-TIME MONITORING</p>
            <h1>GIS Mapping & Visualization</h1>
            <p>Live landslide risk data for the North Eastern Region.</p>
          </div>
        </div>
        <div style={{ flex: 1, minHeight: '500px', borderRadius: '12px', overflow: 'hidden' }}>
          <RiskMap />
        </div>
      </main>
    )
  }

  if (activePage === "offline") {
    return (
      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">LOW-NETWORK SUPPORT</p>
            <h1>Offline Mode</h1>
            <p>Data synced locally for disconnected environments.</p>
          </div>
        </div>
        <div className="coming-card" style={{ textAlign: 'center', padding: '40px' }}>
          <WifiOff size={48} color="#94a3b8" style={{ margin: '0 auto 16px' }} />
          <h2>You are working offline</h2>
          <p>You can still view cached risk maps and draft hazard reports. They will sync automatically when your network returns.</p>
          <button className="text-button" style={{ marginTop: '20px', background: '#e2e8f0', color: '#1e293b', padding: '10px 20px', borderRadius: '8px' }}>
            Sync Now
          </button>
        </div>
      </main>
    )
  }

  if (activePage === "weather") {
    return <WeatherDashboard />;
  }

  if (activePage === "home" && (role.includes("Citizen") || role.includes("Field"))) {
    return <CitizenDashboard role={role} lang={lang} setLang={setLang} />;
  }

  return <DashboardOverview role={role} lang={lang} setLang={setLang} />;
}

function CitizenDashboard({ role, lang, setLang }) {
  const t = translations[lang] || translations.English;
  const [stats, setStats] = useState({ priority_zones: [] });
  
  useEffect(() => {
    fetch("http://127.0.0.1:8000/dashboard_stats")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(() => {});
  }, []);

  return (
    <main className="page-content citizen-view" style={{ background: '#f8fafc', color: '#0f172a', padding: '30px', minHeight: '100vh', borderRadius: '12px' }}>
      <div className="page-heading" style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <p className="eyebrow" style={{ color: '#64748b' }}>LOCAL COMMUNITY PORTAL</p>
          <h1 style={{ color: '#0f172a', fontSize: '2.5rem' }}>Stay Safe, {role === "Remote Citizen" ? "Citizen" : "Field Official"}</h1>
          <p style={{ color: '#334155' }}>Your local hub for real-time safety alerts and hazard reporting.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select className="language-selector" value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#0f172a' }}>
            {Object.keys(translations).map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      {stats.critical_count > 0 && (
        <div style={{ background: '#fef2f2', border: '1px solid #f87171', padding: '20px', borderRadius: '12px', marginBottom: '30px', display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
          <AlertTriangle size={32} color="#dc2626" />
          <div>
            <h3 style={{ color: '#991b1b', margin: '0 0 5px 0' }}>EMERGENCY WARNING</h3>
            <p style={{ color: '#b91c1c', margin: 0 }}>There are currently {stats.critical_count} critical zones requiring immediate attention. Please check the Local Risk Map and adhere to evacuation protocols if you are in a danger zone.</p>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}><Map size={20} /> Current Local Risk</h2>
          <p style={{ color: '#475569', marginBottom: '15px' }}>Check your immediate surroundings for active warnings and hazards based on real-time weather and soil data.</p>
          <div style={{ height: '250px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
            <RiskMap />
          </div>
        </div>

        <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}><FileWarning size={20} /> Community Hazard Reports</h2>
          <p style={{ color: '#475569', marginBottom: '15px' }}>Help us keep everyone safe. If you see a landslide, blocked road, or rapidly rising water, report it immediately.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong>Recent Report: Road Blockage</strong>
              <p style={{ fontSize: '0.9rem', color: '#64748b', margin: '5px 0' }}>Highway 44 near Shilong is blocked due to mudslide.</p>
            </div>
            <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong>Recent Report: Heavy Water Logging</strong>
              <p style={{ fontSize: '0.9rem', color: '#64748b', margin: '5px 0' }}>Brahmaputra river banks are severely saturated.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}


function DashboardOverview({ role, lang, setLang }) {
  const [stats, setStats] = useState({
    critical_count: 0, high_count: 0, reports_count: 0, weather_alerts: 0, priority_zones: []
  });
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/dashboard_stats");
        const data = await res.json();
        setStats(data);
        localStorage.setItem("dashboard_stats", JSON.stringify(data));
        setIsOffline(false);
      } catch (err) {
        setIsOffline(true);
        const cached = localStorage.getItem("dashboard_stats");
        if (cached) setStats(JSON.parse(cached));
      }
    };
    
    fetchStats();
    const interval = setInterval(fetchStats, 60000);
    
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => { setIsOffline(false); fetchStats(); };
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  // Audio Alert System for Critical Zones
  useEffect(() => {
    if (stats.critical_count > 0) {
      const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
      audio.play().catch(e => console.log("Audio autoplay blocked", e));
    }
  }, [stats.critical_count]);

  const t = translations[lang] || translations.English;

  return (
    <main className="page-content" style={{ background: stats.critical_count > 0 ? "radial-gradient(circle, rgba(180,35,24,0.1) 0%, transparent 80%)" : "transparent" }}>
      <div className="page-heading">
        <div>
          <p className="eyebrow">CONTINUOUS MONITORING CENTER</p>
          <h1>{t.situationOverview} {isOffline && <span style={{color:'red', fontSize:'0.8rem'}}>(OFFLINE MODE)</span>}</h1>
          <p>Real-time landslide intelligence for {role}.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select className="language-selector" value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            {Object.keys(translations).map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <div className={`live-indicator ${isOffline ? 'offline' : ''}`}>
            <span style={{ backgroundColor: isOffline ? 'red' : '' }}></span>
            {isOffline ? 'OFFLINE' : 'LIVE'}
          </div>
        </div>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px 16px', borderRadius: '8px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', color: '#4ade80', fontSize: '0.85rem' }}>
        <div style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%', boxShadow: '0 0 8px #4ade80', animation: 'pulse 2s infinite' }}></div>
        <marquee scrollamount="5" style={{ margin: 0 }}>
          [SYSTEM ACTIVE] Continuous Monitoring Initiated... Scanning North Eastern Region... {stats.critical_count > 0 ? `WARNING: ${stats.critical_count} CRITICAL ZONES DETECTED` : "All zones stable"}... AI Automated Precaution Module ACTIVE... Hospitals mapped for rapid deployment...
        </marquee>
      </div>

      <div className="stats-grid">
        <div className="stat-card critical-card">
          <span>{t.criticalZones}</span>
          <strong>{stats.critical_count}</strong>
          <small>Require immediate evacuation</small>
        </div>
        <div className="stat-card high-card">
          <span>{t.highZones}</span>
          <strong>{stats.high_count}</strong>
          <small>Active monitoring needed</small>
        </div>
        <div className="stat-card moderate-card">
          <span>{t.weatherAlerts}</span>
          <strong>{stats.weather_alerts}</strong>
          <small>Heavy rainfall predicted</small>
        </div>
        <div className="stat-card">
          <span>{t.fieldReports}</span>
          <strong>{stats.reports_count}</strong>
          <small>Pending review</small>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="map-placeholder">
          <div className="map-header">
            <div>
              <h2>{t.liveRiskMap}</h2>
              <p>Topography & Weather integration</p>
            </div>
            <Map size={24} />
          </div>
          <div style={{ height: "400px", width: "100%", marginTop: "16px", borderRadius: "12px", overflow: "hidden" }}>
            <RiskMap />
          </div>
        </div>

        <div className="priority-card">
          <div className="section-title">
            <div>
              <h2>{t.riskPrioritization}</h2>
              <p>Target areas for emergency response</p>
            </div>
            <Siren size={23} />
          </div>
          {stats.priority_zones.length === 0 ? (
            <p style={{padding:'20px', color:'#888'}}>No zones found.</p>
          ) : (
            stats.priority_zones.map((zone, idx) => (
              <div className="priority-item" key={idx}>
                <div className="priority-number">0{idx + 1}</div>
                <div>
                  <strong>{zone.name}</strong>
                  <span>{zone.risk_level} · {zone.reason} (Pop: {zone.population})</span>
                </div>
                <b style={{ color: zone.risk_level === 'CRITICAL' ? '#b42318' : '#c85d16' }}>{zone.score}</b>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

import Landing from "./components/Landing";

function App() {
  const [role, setRole] = useState(null);
  const [activePage, setActivePage] = useState("home");
  const [lang, setLang] = useState("English");
  const [isDarkMode, setIsDarkMode] = useState(true); // Default dark
  const [activeAlerts, setActiveAlerts] = useState([]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Fetch active alerts every 10 seconds
  useEffect(() => {
    if (!role) return;
    const fetchAlerts = () => {
      fetch("http://127.0.0.1:8000/active_alerts")
        .then(res => res.json())
        .then(data => setActiveAlerts(data.alerts || []))
        .catch(err => console.log(err));
    };
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000);
    return () => clearInterval(interval);
  }, [role]);

  const selectRole = (selectedRole) => {
    setRole(selectedRole);
    setActivePage(selectedRole.includes("Citizen") ? "home" : "dashboard");
  };

  if (!role) {
    return <Landing onSelectRole={selectRole} lang={lang} setLang={setLang} />;
  }

  return (
    <div className="app-shell">
      <Sidebar
        role={role}
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={() => setRole(null)}
        lang={lang}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
      <div className="main-area" style={{ display: 'flex', flexDirection: 'column' }}>
        {activeAlerts.length > 0 && (
          <div style={{ background: '#ef4444', color: '#fff', padding: '12px 24px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 10, justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden', flexGrow: 1 }}>
              <AlertTriangle className="animate-pulse" />
              <marquee>
                {activeAlerts.map((a, i) => (
                  <span key={i} style={{ marginRight: '40px' }}>
                    <strong>{a.zone} [CRITICAL]:</strong> {a.message}
                  </span>
                ))}
              </marquee>
            </div>
            <button 
              onClick={() => {
                const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
                audio.play();
                alert("Emergency Siren Activated. Please follow evacuation protocols.");
              }}
              style={{ background: '#fff', color: '#ef4444', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap' }}
            >
              Sound Alarm 🔊
            </button>
          </div>
        )}
        <div style={{ flexGrow: 1, overflowY: 'auto' }}>
          <Dashboard role={role} activePage={activePage} lang={lang} setLang={setLang} />
        </div>
      </div>
    </div>
  );
}

export default App;