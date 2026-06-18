import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8011/employees/")
      .then(r => setEmployees(r.data));
  }, []);

  return (
    <div style={{ padding: "32px", maxWidth: "700px", margin: "0 auto" }}>

      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: "8px"
      }}>
        <h1 style={{ color: "#0f1f35", fontSize: "26px", fontWeight: "700" }}>
          Employees
        </h1>
        <button onClick={() => navigate("/employees/add")} style={{
          background: "#0f1f35", color: "white",
          border: "none", padding: "10px 20px",
          borderRadius: "8px", cursor: "pointer",
          fontWeight: "600", fontSize: "14px",
          borderBottom: "3px solid #c9a84c"
        }}>
          + Add Employee
        </button>
      </div>

      <p style={{ color: "#64748b", marginBottom: "24px" }}>
        {employees.length} employees · Click any row to view details
      </p>

      {employees.length === 0 && (
        <div style={{
          background: "white", borderRadius: "12px",
          padding: "48px", textAlign: "center",
          color: "#94a3b8", border: "2px dashed #e2e8f0"
        }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>👥</div>
          <p style={{ fontWeight: "600", marginBottom: "8px" }}>No employees yet</p>
          <p style={{ fontSize: "14px" }}>Click "+ Add Employee" to get started</p>
        </div>
      )}

      {employees.map(emp => (
        <div key={emp.id}
          onClick={() => navigate(`/employees/${emp.id}`)}
          style={{
            background: "white", borderRadius: "12px",
            padding: "16px 24px", marginBottom: "12px",
            cursor: "pointer", display: "flex",
            alignItems: "center", gap: "16px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            border: "1px solid #f1f5f9",
            borderLeft: "4px solid #c9a84c",
            transition: "transform 0.1s"
          }}>
          <div style={{
            width: "44px", height: "44px", borderRadius: "50%",
            background: "#0f1f35", color: "white",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: "700", fontSize: "18px", flexShrink: 0
          }}>{emp.name[0]}</div>

          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: "700", color: "#0f1f35" }}>{emp.name}</div>
            <div style={{ color: "#64748b", fontSize: "14px" }}>
              {emp.role} · {emp.department}
            </div>
          </div>

          <div style={{
            background: emp.status === "active" ? "#f0fdf4" :
                        emp.status === "inactive" ? "#fef2f2" : "#fffbeb",
            color: emp.status === "active" ? "#16a34a" :
                   emp.status === "inactive" ? "#ef4444" : "#f59e0b",
            padding: "4px 12px", borderRadius: "20px",
            fontSize: "12px", fontWeight: "600",
            textTransform: "capitalize"
          }}>{emp.status}</div>

          <span style={{ color: "#94a3b8" }}>→</span>
        </div>
      ))}
    </div>
  );
}