import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, ResponsiveContainer
} from "recharts";

const DEPT_COLORS = {
  "Engineering":    "#0f1f35",
  "Design":         "#7c3aed",
  "Analytics":      "#0891b2",
  "Infrastructure": "#0d9488",
  "Management":     "#c9a84c",
  "HR":             "#db2777",
  "Finance":        "#16a34a",
};

const STATUS_COLORS = ["#16a34a", "#ef4444", "#f59e0b"];

const getDeptColor = (dept) => DEPT_COLORS[dept] || "#64748b";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8011/employees/")
      .then(r => setEmployees(r.data))
      .catch(console.error);
  }, []);

  const total = employees.length;
  const active = employees.filter(e => e.status === "active").length;
  const inactive = employees.filter(e => e.status === "inactive").length;
  const pending = employees.filter(e => e.status === "pending").length;

  const deptMap = {};
  employees.forEach(e => {
    deptMap[e.department] = (deptMap[e.department] || 0) + 1;
  });

  const barData = Object.entries(deptMap).map(([name, count]) => ({
    name,
    Employees: count,
    fill: getDeptColor(name)
  }));

  const pieData = [
    { name: "Active", value: active },
    { name: "Inactive", value: inactive },
    { name: "Pending", value: pending },
  ].filter(d => d.value > 0);

  return (
    <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>

      {/* Header */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "flex-start", marginBottom: "32px",
        paddingBottom: "24px", borderBottom: "2px solid #f1f5f9"
      }}>
        <div>
          <div style={{
            fontSize: "11px", letterSpacing: "2px",
            color: "#c9a84c", fontWeight: "700", marginBottom: "8px"
          }}>ACTORYX EMS</div>
          <h1 style={{ color: "#0f1f35", fontSize: "28px", fontWeight: "700" }}>
            Analytics Dashboard
          </h1>
          <p style={{ color: "#64748b", marginTop: "4px", fontSize: "14px" }}>
            Live data from FastAPI · port 8011
          </p>
        </div>
        <button onClick={() => navigate("/employees/add")} style={{
          background: "#0f1f35", color: "white",
          border: "none", padding: "12px 24px",
          borderRadius: "8px", cursor: "pointer",
          fontWeight: "700", fontSize: "14px",
          borderBottom: "3px solid #c9a84c"
        }}>+ Add Employee</button>
      </div>

      {/* Stat Cards */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px", marginBottom: "32px"
      }}>
        <StatCard label="TOTAL EMPLOYEES" value={total} icon="👥" accent="#c9a84c" textColor="#0f1f35" />
        <StatCard label="ACTIVE" value={active} icon="✅" accent="#16a34a" textColor="#065f46" />
        <StatCard label="INACTIVE" value={inactive} icon="⛔" accent="#ef4444" textColor="#7f1d1d" />
        <StatCard label="PENDING" value={pending} icon="⏳" accent="#f59e0b" textColor="#78350f" />
      </div>

      {/* Department Legend */}
      <div style={{
        background: "white", borderRadius: "12px",
        padding: "20px 24px", marginBottom: "24px",
        border: "1px solid #f1f5f9"
      }}>
        <p style={{
          fontSize: "11px", color: "#94a3b8",
          letterSpacing: "1.5px", fontWeight: "700", marginBottom: "14px"
        }}>DEPARTMENT COLOUR KEY</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {Object.entries(DEPT_COLORS).map(([dept, color]) => (
            <div key={dept} style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "6px 14px", background: "#f8fafc",
              borderRadius: "20px", border: "1px solid #e2e8f0"
            }}>
              <div style={{
                width: "10px", height: "10px",
                borderRadius: "50%", background: color
              }} />
              <span style={{ fontSize: "13px", color: "#0f1f35", fontWeight: "500" }}>
                {dept}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div style={{
        display: "grid", gridTemplateColumns: "1.2fr 1fr",
        gap: "24px", marginBottom: "24px"
      }}>

        {/* Bar Chart */}
        <div style={cardStyle}>
          <h3 style={{ color: "#0f1f35", fontWeight: "700", marginBottom: "4px" }}>
            Employees by Department
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "16px" }}>
            Headcount per department
          </p>
          <hr style={{ border: "none", borderTop: "2px solid #c9a84c", marginBottom: "20px" }} />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="Employees" radius={[6, 6, 0, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div style={cardStyle}>
          <h3 style={{ color: "#0f1f35", fontWeight: "700", marginBottom: "4px" }}>
            Status Breakdown
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "16px" }}>
            Active vs Inactive vs Pending
          </p>
          <hr style={{ border: "none", borderTop: "2px solid #c9a84c", marginBottom: "20px" }} />
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="45%"
                outerRadius={90}
                innerRadius={50}
                paddingAngle={3}
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={STATUS_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Table */}
      <div style={cardStyle}>
        <h3 style={{ color: "#0f1f35", fontWeight: "700", marginBottom: "4px" }}>
          Department Summary
        </h3>
        <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "16px" }}>
          Full breakdown by department
        </p>
        <hr style={{ border: "none", borderTop: "2px solid #c9a84c", marginBottom: "0" }} />
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["Department", "Headcount", "% of Total", "Share"].map(h => (
                <th key={h} style={{
                  padding: "12px 16px", textAlign: "left",
                  fontSize: "11px", color: "#94a3b8",
                  fontWeight: "700", letterSpacing: "1px"
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {barData.map((row, i) => (
              <tr key={row.name} style={{
                borderTop: "1px solid #f1f5f9",
                background: i % 2 === 0 ? "white" : "#fafbfc"
              }}>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: "12px", height: "12px",
                      borderRadius: "3px", background: row.fill
                    }} />
                    <span style={{ color: "#0f1f35", fontWeight: "600", fontSize: "14px" }}>
                      {row.name}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{
                    background: row.fill + "20", color: row.fill,
                    padding: "4px 12px", borderRadius: "20px",
                    fontWeight: "700", fontSize: "13px"
                  }}>{row.Employees}</span>
                </td>
                <td style={{ padding: "14px 16px", color: "#64748b", fontSize: "14px" }}>
                  {total > 0 ? ((row.Employees / total) * 100).toFixed(1) : 0}%
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{
                    width: `${total > 0 ? (row.Employees / total) * 100 : 0}%`,
                    minWidth: "4px", height: "8px",
                    background: row.fill, borderRadius: "4px",
                    maxWidth: "120px"
                  }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

function StatCard({ label, value, icon, accent, textColor }) {
  return (
    <div style={{
      background: "white", borderRadius: "12px", padding: "24px",
      borderTop: `4px solid ${accent}`,
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      border: "1px solid #f1f5f9",
      borderTopColor: accent
    }}>
      <div style={{ fontSize: "28px", marginBottom: "12px" }}>{icon}</div>
      <div style={{ fontSize: "40px", fontWeight: "800", color: textColor, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{
        fontSize: "11px", color: "#94a3b8",
        letterSpacing: "1.5px", marginTop: "10px", fontWeight: "700"
      }}>{label}</div>
    </div>
  );
}

const cardStyle = {
  background: "white", borderRadius: "12px",
  padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  border: "1px solid #f1f5f9"
};