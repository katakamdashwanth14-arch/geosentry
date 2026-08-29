import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";
import { BarChart3, TrendingUp, CloudRain } from "lucide-react";

function AnalyticsDashboard() {
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    // We fetch mocked historical data from our new backend endpoint
    fetch("http://127.0.0.1:8000/historical_risk")
      .then((res) => res.json())
      .then((data) => setHistoryData(data.history))
      .catch((err) => console.error("Error fetching history:", err));
  }, []);

  return (
    <div className="analytics-container">
      <div className="section-title">
        <div>
          <h2>Historical Risk Analysis</h2>
          <p>7-Day trend for high-risk zones</p>
        </div>
        <BarChart3 size={24} />
      </div>

      <div className="charts-grid">
        {/* Chart 1: Risk Score Trends */}
        <div className="chart-card">
          <div className="chart-header">
            <h3><TrendingUp size={18} style={{ marginRight: 8, display: "inline" }}/> Overall Risk Score</h3>
            <span>Comparing top 2 zones</span>
          </div>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={historyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis dataKey="day" stroke="#888" />
                <YAxis stroke="#888" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1e1e1e", borderColor: "#333", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Legend />
                <Line type="monotone" dataKey="zone_a_risk" name="Guwahati Hills" stroke="#b42318" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="zone_b_risk" name="Shillong Pass" stroke="#c85d16" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Rainfall vs Soil Moisture */}
        <div className="chart-card">
          <div className="chart-header">
            <h3><CloudRain size={18} style={{ marginRight: 8, display: "inline" }}/> Environmental Factors (Guwahati)</h3>
            <span>Rainfall (mm) vs Soil Moisture (%)</span>
          </div>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={historyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSoil" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis dataKey="day" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1e1e1e", borderColor: "#333", borderRadius: "8px" }}
                />
                <Legend />
                <Area type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRain)" />
                <Area type="monotone" dataKey="soil" name="Soil Moisture (%)" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSoil)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;

