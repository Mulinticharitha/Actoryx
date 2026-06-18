import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [emp, setEmp] = useState(null);
  const [archiving, setArchiving] = useState(false);
  const [archived, setArchived] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:8011/employees/${id}`)
      .then(r => setEmp(r.data))
      .catch(() => navigate("/404"));
  }, [id]);

  const handleArchive = async () => {
    if (!window.confirm(`Archive ${emp.name}? They will be marked as inactive.`)) return;
    setArchiving(true);
    try {
      const res = await axios.patch(`http://localhost:8011/employees/${id}/archive`);
      setEmp(res.data);
      setArchived(true);
    } catch (e) {
      alert("Failed to archive employee.");
    } finally {
      setArchiving(false);
    }
  };

  if (!emp) return (
    <div style={{ textAlign: "center", marginTop: "80px", color: "#64748b" }}>
      Loading...
    </div>
  );

  const statusColor = emp.status === "active" ? "#16a34a"
    : emp.status === "inactive" ? "#ef4444" : "#f59e0b";
  const statusBg = emp.status === "active" ? "#f0fdf4"
    : emp.status === "inactive" ? "#fef2f2" : "#fffbeb";

  return (
    <div style={{ padding: "40px", maxWidth: "560px", margin: "0 auto" }}>

      {/* Back button */}
      <button onClick={() => navigate(-1)} style={{
        background: "transparent", border: "1px solid #e2e8f0",
        padding: "8px 16px", borderRadius: "6px",
        cursor: "pointer", color: "#64748b",
        fontSize: "13px", marginBottom: "24px"
      }}>← Back</button>

      {/* Archived banner */}
      {archived && (
        <div style={{
          background: "#fef2f2", border: "1px solid #fecaca",
          borderRadius: "10px", padding: "14px 20px",
          marginBottom: "20px", display: "flex",
          alignItems: "center", gap: "10px"
        }}>
          <span style={{ fontSize: "20px" }}>⛔</span>
          <div>
            <div style={{ color: "#991b1b", fontWeight: "700", fontSize: "14px" }}>
              Employee Archived
            </div>
            <div style={{ color: "#b91c1c", fontSize: "13px" }}>
              {emp.name} has been moved to inactive status.
            </div>
          </div>
        </div>
      )}

      {/* Main Card */}
      <div style={{
        background: "white", borderRadius: "16px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        overflow: "hidden", border: "1px solid #f1f5f9"
      }}>

        {/* Top color bar */}
        <div style={{
          height: "6px",
          background: emp.status === "active" ? "#c9a84c"
            : emp.status === "inactive" ? "#ef4444" : "#f59e0b"
        }} />

        <div style={{ padding: "36px" }}>

          {/* Avatar + Name */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <div style={{
              width: "80px", height: "80px", borderRadius: "50%",
              background: "#0f1f35", color: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "32px", fontWeight: "700",
              margin: "0 auto 16px",
              border: "4px solid #c9a84c"
            }}>{emp.name[0]}</div>

            <h2 style={{
              color: "#0f1f35", fontSize: "22px",
              fontWeight: "700", marginBottom: "4px"
            }}>{emp.name}</h2>

            <p style={{ color: "#64748b", fontSize: "15px" }}>{emp.role}</p>

            <div style={{
              display: "inline-block",
              background: statusBg,
              color: statusColor,
              padding: "4px 16px", borderRadius: "20px",
              fontSize: "12px", fontWeight: "700",
              marginTop: "10px", textTransform: "uppercase",
              letterSpacing: "1px"
            }}>{emp.status}</div>
          </div>

          {/* Details Table */}
          <div style={{
            border: "1px solid #f1f5f9",
            borderRadius: "10px", overflow: "hidden",
            marginBottom: "28px"
          }}>
            {[
              ["🏢", "DEPARTMENT", emp.department],
              ["📧", "EMAIL", emp.email],
              ["📅", "JOINED", emp.joined],
              ["🆔", "EMPLOYEE ID", id.slice(-8).toUpperCase()],
            ].map(([icon, label, val], i) => (
              <div key={label} style={{
                display: "flex", alignItems: "center",
                padding: "14px 20px",
                background: i % 2 === 0 ? "#f8fafc" : "white",
                borderBottom: i < 3 ? "1px solid #f1f5f9" : "none"
              }}>
                <span style={{ marginRight: "10px", fontSize: "16px" }}>{icon}</span>
                <span style={{
                  color: "#94a3b8", fontSize: "12px",
                  fontWeight: "700", letterSpacing: "1px",
                  width: "120px", flexShrink: 0
                }}>{label}</span>
                <span style={{ color: "#0f1f35", fontWeight: "500" }}>{val}</span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: "12px" }}>
            {emp.status !== "inactive" ? (
              <button onClick={handleArchive} disabled={archiving} style={{
                flex: 1, padding: "13px",
                background: archiving ? "#f1f5f9" : "#fef2f2",
                color: archiving ? "#94a3b8" : "#dc2626",
                border: "1.5px solid",
                borderColor: archiving ? "#e2e8f0" : "#fecaca",
                borderRadius: "8px", cursor: archiving ? "not-allowed" : "pointer",
                fontWeight: "700", fontSize: "14px",
                transition: "all 0.2s"
              }}>
                {archiving ? "Archiving..." : "⛔ Archive Employee"}
              </button>
            ) : (
              <div style={{
                flex: 1, padding: "13px",
                background: "#f8fafc",
                color: "#94a3b8",
                border: "1.5px solid #e2e8f0",
                borderRadius: "8px", textAlign: "center",
                fontSize: "14px", fontWeight: "600"
              }}>
                ✓ Already Archived
              </div>
            )}

            <button onClick={() => navigate("/employees")} style={{
              flex: 1, padding: "13px",
              background: "#0f1f35", color: "white",
              border: "none", borderRadius: "8px",
              cursor: "pointer", fontWeight: "700",
              fontSize: "14px",
              borderBottom: "3px solid #c9a84c"
            }}>
              ← All Employees
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}