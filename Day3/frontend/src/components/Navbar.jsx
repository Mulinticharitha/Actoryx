import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: "#0f1f35",
      padding: "0 40px",
      display: "flex",
      alignItems: "center",
      height: "64px",
      gap: "8px",
      borderBottom: "3px solid #c9a84c",
      boxShadow: "0 2px 12px rgba(0,0,0,0.3)"
    }}>
      <Link to="/" style={{ textDecoration: "none", marginRight: "auto" }}>
        <span style={{ color: "white", fontWeight: "700", fontSize: "20px", letterSpacing: "2px" }}>
          ACTORYX
        </span>
        <span style={{ color: "#c9a84c", fontWeight: "400", fontSize: "14px", marginLeft: "8px", letterSpacing: "3px" }}>
          EMS
        </span>
      </Link>

      {user && (
        <>
          <NavLink to="/home" active={isActive("/home")}>Home</NavLink>
          <NavLink to="/dashboard" active={isActive("/dashboard")}>Dashboard</NavLink>
          <NavLink to="/employees" active={isActive("/employees")}>Employees</NavLink>
          <div style={{
            width: "1px", height: "24px",
            background: "#2a3f5f", margin: "0 8px"
          }} />
          <div style={{
            display: "flex", alignItems: "center", gap: "8px",
            color: "#94a3b8", fontSize: "14px"
          }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "50%",
              background: "#c9a84c", color: "#0f1f35",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: "700", fontSize: "14px"
            }}>
              {user.username[0].toUpperCase()}
            </div>
            <span style={{ color: "#cbd5e1" }}>{user.username}</span>
          </div>
          <button onClick={handleLogout} style={{
            border: "1px solid #2a3f5f",
            background: "transparent",
            color: "#94a3b8",
            padding: "6px 16px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "13px",
            marginLeft: "8px",
            transition: "all 0.2s"
          }}>Logout</button>
        </>
      )}
    </nav>
  );
}

function NavLink({ to, children, active }) {
  return (
    <Link to={to} style={{
      color: active ? "#0f1f35" : "#94a3b8",
      textDecoration: "none",
      background: active ? "#c9a84c" : "transparent",
      padding: "6px 18px",
      borderRadius: "6px",
      fontWeight: active ? "600" : "400",
      fontSize: "14px",
      letterSpacing: "0.5px",
      transition: "all 0.2s"
    }}>{children}</Link>
  );
}