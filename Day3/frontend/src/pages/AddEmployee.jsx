import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const departments = ["Engineering", "Design", "Analytics", "Infrastructure", "Management", "HR", "Finance"];
const roles = ["Developer", "Designer", "Analyst", "Manager", "Intern", "Lead", "Engineer", "Consultant"];
const statuses = ["active", "inactive", "pending"];

export default function AddEmployee() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    role: "",
    department: "",
    email: "",
    status: "active"
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.role.trim()) e.role = "Role is required";
    if (!form.department) e.department = "Department is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    return e;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }

    setLoading(true);
    try {
      await axios.post("http://localhost:8011/employees/", form);
      setSuccess(true);
      setTimeout(() => navigate("/employees"), 1800);
    } catch (err) {
      alert("Failed to add employee. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{
        minHeight: "80vh", display: "flex",
        alignItems: "center", justifyContent: "center"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "80px", height: "80px",
            background: "#f0fdf4", border: "3px solid #10b981",
            borderRadius: "50%", display: "flex",
            alignItems: "center", justifyContent: "center",
            fontSize: "36px", margin: "0 auto 20px"
          }}>✓</div>
          <h2 style={{ color: "#0f1f35", marginBottom: "8px" }}>Employee Added!</h2>
          <p style={{ color: "#64748b" }}>Redirecting to employee list...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "0 auto" }}>

      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <button onClick={() => navigate(-1)} style={{
          background: "transparent", border: "1px solid #e2e8f0",
          padding: "8px 16px", borderRadius: "6px",
          cursor: "pointer", color: "#64748b",
          fontSize: "13px", marginBottom: "20px"
        }}>← Back</button>

        <h1 style={{
          color: "#0f1f35", fontSize: "26px",
          fontWeight: "700", letterSpacing: "0.5px"
        }}>Add New Employee</h1>
        <p style={{ color: "#64748b", marginTop: "4px" }}>
          Fill in the details below to add a new employee to the system.
        </p>
      </div>

      {/* Form Card */}
      <div style={{
        background: "white", borderRadius: "16px",
        padding: "40px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        borderTop: "4px solid #c9a84c"
      }}>

        {/* Row 1 — Name & Email */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
          <div>
            <Field
              label="FULL NAME"
              placeholder="e.g. Ravi Kumar"
              value={form.name}
              onChange={v => handleChange("name", v)}
              error={errors.name}
            />
          </div>
          <div>
            <Field
              label="EMAIL ADDRESS"
              placeholder="e.g. ravi@actoryx.com"
              value={form.email}
              onChange={v => handleChange("email", v)}
              error={errors.email}
              type="email"
            />
          </div>
        </div>

        {/* Row 2 — Role & Department */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
          <div>
            <label style={labelStyle}>ROLE</label>
            <input
              list="roles-list"
              value={form.role}
              onChange={e => handleChange("role", e.target.value)}
              placeholder="e.g. React Developer"
              style={{
                ...inputStyle,
                borderColor: errors.role ? "#ef4444" : "#e2e8f0"
              }}
            />
            <datalist id="roles-list">
              {roles.map(r => <option key={r} value={r} />)}
            </datalist>
            {errors.role && <p style={errorStyle}>{errors.role}</p>}
          </div>

          <div>
            <label style={labelStyle}>DEPARTMENT</label>
            <select
              value={form.department}
              onChange={e => handleChange("department", e.target.value)}
              style={{
                ...inputStyle,
                borderColor: errors.department ? "#ef4444" : "#e2e8f0",
                background: "white"
              }}
            >
              <option value="">Select department...</option>
              {departments.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.department && <p style={errorStyle}>{errors.department}</p>}
          </div>
        </div>

        {/* Row 3 — Status */}
        <div style={{ marginBottom: "32px" }}>
          <label style={labelStyle}>EMPLOYMENT STATUS</label>
          <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            {statuses.map(s => (
              <button key={s} onClick={() => handleChange("status", s)}
                style={{
                  flex: 1, padding: "12px",
                  border: `2px solid ${form.status === s ? statusColor(s) : "#e2e8f0"}`,
                  background: form.status === s ? statusBg(s) : "white",
                  borderRadius: "8px", cursor: "pointer",
                  fontWeight: form.status === s ? "700" : "400",
                  color: form.status === s ? statusColor(s) : "#64748b",
                  fontSize: "13px", textTransform: "capitalize",
                  transition: "all 0.15s"
                }}>
                <div style={{ fontSize: "18px", marginBottom: "4px" }}>
                  {s === "active" ? "✅" : s === "inactive" ? "⛔" : "⏳"}
                </div>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr style={{ border: "none", borderTop: "1px solid #f1f5f9", marginBottom: "24px" }} />

        {/* Preview Card */}
        {form.name && (
          <div style={{
            background: "#f8fafc", border: "1px solid #e2e8f0",
            borderRadius: "10px", padding: "16px 20px",
            marginBottom: "24px", display: "flex",
            alignItems: "center", gap: "16px"
          }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "50%",
              background: "#0f1f35", color: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: "700", fontSize: "20px", flexShrink: 0
            }}>{form.name[0]?.toUpperCase()}</div>
            <div>
              <div style={{ fontWeight: "700", color: "#0f1f35" }}>{form.name || "—"}</div>
              <div style={{ color: "#64748b", fontSize: "13px" }}>
                {form.role || "No role"} · {form.department || "No dept"}
              </div>
              <div style={{ color: "#94a3b8", fontSize: "12px" }}>{form.email || "No email"}</div>
            </div>
            <div style={{
              marginLeft: "auto",
              background: statusBg(form.status),
              color: statusColor(form.status),
              padding: "4px 12px", borderRadius: "20px",
              fontSize: "12px", fontWeight: "600",
              textTransform: "capitalize"
            }}>{form.status}</div>
          </div>
        )}

        {/* Submit Button */}
        <button onClick={handleSubmit} disabled={loading} style={{
          width: "100%", padding: "16px",
          background: loading ? "#94a3b8" : "#0f1f35",
          color: "white", border: "none",
          borderRadius: "8px", fontSize: "15px",
          fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
          letterSpacing: "1px",
          borderBottom: loading ? "none" : "3px solid #c9a84c"
        }}>
          {loading ? "Saving..." : "ADD EMPLOYEE →"}
        </button>

      </div>
    </div>
  );
}

function Field({ label, placeholder, value, onChange, error, type = "text" }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          ...inputStyle,
          borderColor: error ? "#ef4444" : "#e2e8f0"
        }}
      />
      {error && <p style={errorStyle}>{error}</p>}
    </div>
  );
}

function statusColor(s) {
  return s === "active" ? "#16a34a" : s === "inactive" ? "#ef4444" : "#f59e0b";
}
function statusBg(s) {
  return s === "active" ? "#f0fdf4" : s === "inactive" ? "#fef2f2" : "#fffbeb";
}

const labelStyle = {
  display: "block", fontSize: "11px",
  fontWeight: "700", color: "#64748b",
  letterSpacing: "1.5px", marginBottom: "8px"
};

const inputStyle = {
  width: "100%", padding: "12px 16px",
  border: "1.5px solid #e2e8f0",
  borderRadius: "8px", fontSize: "14px",
  outline: "none", boxSizing: "border-box",
  color: "#0f1f35"
};

const errorStyle = {
  color: "#ef4444", fontSize: "12px", marginTop: "4px"
};