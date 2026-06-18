import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) return alert("Please fill in both fields.");
    setLoading(true);
    try {
      await axios.post("http://localhost:8011/auth/login", { username, password });
      login(username);
      navigate("/home");
    } catch (e) {
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a1628 0%, #1a3a5c 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px"
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{
            width: "72px", height: "72px",
            background: "#c9a84c",
            borderRadius: "16px",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px",
            fontSize: "32px", fontWeight: "900", color: "#0f1f35"
          }}>A</div>
          <h1 style={{
            color: "white", fontSize: "28px",
            fontWeight: "700", letterSpacing: "4px", marginBottom: "8px"
          }}>ACTORYX</h1>
          <p style={{ color: "#64748b", fontSize: "14px", letterSpacing: "1px" }}>
            EMPLOYEE MANAGEMENT SYSTEM
          </p>
        </div>

        {/* Form Card */}
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "40px",
          boxShadow: "0 24px 64px rgba(0,0,0,0.4)"
        }}>
          <h2 style={{
            color: "#0f1f35", fontSize: "20px",
            fontWeight: "700", marginBottom: "28px",
            borderBottom: "2px solid #c9a84c",
            paddingBottom: "16px"
          }}>Sign In to Your Account</h2>

          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block", fontSize: "11px",
              fontWeight: "700", color: "#64748b",
              letterSpacing: "1.5px", marginBottom: "8px"
            }}>USERNAME</label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="e.g. vijay"
              style={{
                width: "100%", padding: "12px 16px",
                border: "1.5px solid #e2e8f0",
                borderRadius: "8px", fontSize: "15px",
                outline: "none", boxSizing: "border-box",
                transition: "border-color 0.2s"
              }}
            />
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={{
              display: "block", fontSize: "11px",
              fontWeight: "700", color: "#64748b",
              letterSpacing: "1.5px", marginBottom: "8px"
            }}>PASSWORD</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="Any password"
              style={{
                width: "100%", padding: "12px 16px",
                border: "1.5px solid #e2e8f0",
                borderRadius: "8px", fontSize: "15px",
                outline: "none", boxSizing: "border-box"
              }}
            />
          </div>

          <button onClick={handleLogin} disabled={loading} style={{
            width: "100%", padding: "14px",
            background: loading ? "#94a3b8" : "#0f1f35",
            color: "white", border: "none",
            borderRadius: "8px", fontSize: "15px",
            fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
            letterSpacing: "1px", marginBottom: "20px"
          }}>
            {loading ? "Signing In..." : "SIGN IN →"}
          </button>

          <div style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            padding: "12px 16px",
            textAlign: "center"
          }}>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>
              🔓 Demo mode — any username + password works
            </p>
          </div>
        </div>

        <p style={{
          textAlign: "center", color: "#334155",
          fontSize: "12px", marginTop: "24px"
        }}>
          ACTORYX EMS · Secure Employee Portal
        </p>
      </div>
    </div>
  );
}