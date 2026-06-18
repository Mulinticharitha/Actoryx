import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", paddingTop: "80px" }}>
      <div style={{ fontSize: "120px", color: "#e2e8f0", fontWeight: "bold" }}>404</div>
      <h2 style={{ color: "#1e2a3a", marginBottom: "8px" }}>Page Not Found</h2>
      <p style={{ color: "#64748b", marginBottom: "24px" }}>No route matches this path</p>
      <button onClick={() => navigate("/")} style={{
        background: "#f97316", color: "white", border: "none",
        padding: "12px 24px", borderRadius: "8px", cursor: "pointer", fontSize: "16px"
      }}>← Back to Home</button>
    </div>
  );
}