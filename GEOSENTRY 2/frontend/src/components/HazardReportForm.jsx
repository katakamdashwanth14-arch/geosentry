import { useState } from "react";
import { FileWarning, Upload, MapPin, CheckCircle } from "lucide-react";

function HazardReportForm({ lang }) {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("description", description);
    formData.append("location", location || "Unknown Location");
    if (file) {
      formData.append("photo", file);
    }

    try {
      if (!navigator.onLine) throw new Error("Offline");
      const res = await fetch("http://127.0.0.1:8000/report_hazard", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.status === "success") {
        setIsSuccess(true);
      }
    } catch (err) {
      console.error("Network error, saving offline:", err);
      // Save locally to sync later
      const offlineReports = JSON.parse(localStorage.getItem('offline_reports') || '[]');
      offlineReports.push({ description, location, timestamp: Date.now() });
      localStorage.setItem('offline_reports', JSON.stringify(offlineReports));
      setIsSuccess(true); // Treat as success for UI
      alert("Network unavailable. Report saved locally and will sync when online.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="report-card" style={{ textAlign: "center", padding: "40px 20px" }}>
        <CheckCircle size={48} color="#4ade80" style={{ margin: "0 auto 16px auto" }} />
        <h2>Report Submitted</h2>
        <p>Thank you! Your report has been sent to GEOSENTRY authorities.</p>
        <button className="text-button" onClick={() => setIsSuccess(false)} style={{ marginTop: "16px" }}>
          Submit another report
        </button>
      </div>
    );
  }

  return (
    <div className="report-card" style={{ textAlign: "left", alignItems: "stretch" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <div className="report-icon" style={{ margin: 0, marginRight: "16px", width: "48px", height: "48px" }}>
          <FileWarning size={24} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Report a Hazard</h2>
          <p style={{ margin: 0, color: "#aaa", fontSize: "0.9rem" }}>Upload photos of cracks, slope movement, or water seepage.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem", color: "#ccc" }}>Description of Hazard</label>
          <textarea 
            required
            placeholder="E.g. Large cracks have appeared on the road near the hillside..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "rgba(0,0,0,0.2)", border: "1px solid #333", color: "white", minHeight: "100px" }}
          />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem", color: "#ccc" }}>Approximate Location</label>
          <div style={{ position: "relative" }}>
            <MapPin size={18} style={{ position: "absolute", left: "12px", top: "14px", color: "#888" }} />
            <input 
              type="text" 
              placeholder="Enter location or landmark"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{ width: "100%", padding: "12px 12px 12px 40px", borderRadius: "8px", background: "rgba(0,0,0,0.2)", border: "1px solid #333", color: "white" }}
            />
          </div>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem", color: "#ccc" }}>Photo Evidence (Optional)</label>
          <div style={{ border: "2px dashed #444", borderRadius: "8px", padding: "20px", textAlign: "center", cursor: "pointer", background: "rgba(255,255,255,0.02)" }}>
            <Upload size={24} style={{ color: "#888", marginBottom: "8px" }} />
            <br />
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              style={{ display: "block", width: "100%", color: "#ccc", fontSize: "0.9rem", margin: "0 auto", cursor: "pointer" }}
            />
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className="primary-button" style={{ marginTop: "8px", justifyContent: "center" }}>
          {isSubmitting ? "Submitting..." : "Submit Hazard Report"}
        </button>
      </form>
    </div>
  );
}

export default HazardReportForm;
