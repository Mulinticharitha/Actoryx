import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const features = [
  {
    icon: "📊",
    title: "Analytics Dashboard",
    desc: "Real-time charts showing department distribution, employee status breakdown, and headcount trends.",
    link: "/dashboard"
  },
  {
    icon: "👥",
    title: "Employee Directory",
    desc: "Browse and search all employees. Click any record to view full profile details.",
    link: "/employees"
  },
  {
    icon: "⚡",
    title: "FastAPI Backend",
    desc: "High-performance REST API running on port 8011 with full CRUD operations and MongoDB integration.",
    link: null
  },
  {
    icon: "🗄️",
    title: "MongoDB Database",
    desc: "Flexible document storage for employee records with real-time data synchronization.",
    link: null
  },
];

const stats = [
  { label: "API Response", value: "< 50ms" },
  { label: "Tech Stack", value: "3 Layers" },
  { label: "API Port", value: "8011" },
  { label: "DB", value: "MongoDB" },
];

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8" }}>

      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(135deg, #0f1f35 0%, #1a3a5c 100%)",
        padding: "80px 40px",
        textAlign: "center",
        borderBottom: "4px solid #c9a84c"
      }}>
        <div style={{
          display: "inline-block",
          background: "rgba(201,168,76,0.15)",
          border: "1px solid rgba(201,168,76,0.4)",
          color: "#c9a84c",
          padding: "6px 20px",
          borderRadius: "20px",
          fontSize: "13px",
          letterSpacing: "2px",
          marginBottom: "24px"
        }}>
          EMPLOYEE MANAGEMENT SYSTEM
        </div>

        <h1 style={{
          color: "white",
          fontSize: "48px",
          fontWeight: "700",
          letterSpacing: "4px",
          marginBottom: "16px"
        }}>
          ACTORYX <span style={{ color: "#c9a84c" }}>EMS</span>
        </h1>

        <p style={{
          color: "#94a3b8",
          fontSize: "18px",
          maxWidth: "560px",
          margin: "0 auto 40px",
          lineHeight: "1.6"
        }}>
          A modern full-stack Employee Management System built with
          React, FastAPI, and MongoDB.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/dashboard")} style={{
            background: "#c9a84c",
            color: "#0f1f35",
            border: "none",
            padding: "14px 32px",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "700",
            cursor: "pointer",
            letterSpacing: "0.5px"
          }}>
            View Dashboard →
          </button>
          <button onClick={() => navigate("/employees")} style={{
            background: "transparent",
            color: "white",
            border: "2px solid rgba(255,255,255,0.3)",
            padding: "14px 32px",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer"
          }}>
            Browse Employees
          </button>
        </div>

        {/* Quick Stats */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "48px",
          marginTop: "56px",
          flexWrap: "wrap"
        }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ color: "#c9a84c", fontSize: "22px", fontWeight: "700" }}>{s.value}</div>
              <div style={{ color: "#64748b", fontSize: "12px", letterSpacing: "1px", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Welcome Banner */}
      <div style={{
        background: "white",
        borderBottom: "1px solid #e2e8f0",
        padding: "20px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div>
          <span style={{ color: "#64748b", fontSize: "14px" }}>Welcome back, </span>
          <span style={{ color: "#0f1f35", fontWeight: "700", fontSize: "14px" }}>
            {user?.username}
          </span>
        </div>
        <div style={{
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          color: "#16a34a",
          padding: "4px 16px",
          borderRadius: "20px",
          fontSize: "13px"
        }}>
          ● System Online · Port 8011
        </div>
      </div>

      {/* Features Grid */}
      <div style={{ padding: "60px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{
          textAlign: "center",
          color: "#0f1f35",
          fontSize: "28px",
          fontWeight: "700",
          marginBottom: "8px",
          letterSpacing: "1px"
        }}>
          System Features
        </h2>
        <p style={{
          textAlign: "center",
          color: "#64748b",
          marginBottom: "48px",
          fontSize: "15px"
        }}>
          Everything you need to manage your workforce efficiently
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px"
        }}>
          {features.map((f, i) => (
            <div key={i} onClick={() => f.link && navigate(f.link)}
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "32px 28px",
                cursor: f.link ? "pointer" : "default",
                transition: "all 0.2s",
                borderTop: "4px solid #c9a84c"
              }}>
              <div style={{ fontSize: "36px", marginBottom: "16px" }}>{f.icon}</div>
              <h3 style={{
                color: "#0f1f35",
                fontSize: "16px",
                fontWeight: "700",
                marginBottom: "10px",
                letterSpacing: "0.5px"
              }}>{f.title}</h3>
              <p style={{
                color: "#64748b",
                fontSize: "14px",
                lineHeight: "1.6"
              }}>{f.desc}</p>
              {f.link && (
                <div style={{
                  color: "#c9a84c",
                  fontSize: "13px",
                  fontWeight: "600",
                  marginTop: "16px"
                }}>
                  Explore →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div style={{
        background: "#0f1f35",
        padding: "60px 40px",
        textAlign: "center"
      }}>
        <h2 style={{
          color: "white",
          fontSize: "24px",
          fontWeight: "700",
          marginBottom: "8px",
          letterSpacing: "1px"
        }}>Tech Stack</h2>
        <p style={{ color: "#64748b", marginBottom: "40px" }}>Built with modern technologies</p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          flexWrap: "wrap"
        }}>
          {[
            { name: "React 18", sub: "Frontend UI", color: "#61dafb" },
            { name: "FastAPI", sub: "Backend API", color: "#009688" },
            { name: "MongoDB", sub: "Database", color: "#4db33d" },
            { name: "React Router v6", sub: "Navigation", color: "#ca4245" },
            { name: "Recharts", sub: "Data Viz", color: "#c9a84c" },
          ].map(t => (
            <div key={t.name} style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              padding: "20px 28px",
              minWidth: "140px"
            }}>
              <div style={{
                color: t.color,
                fontSize: "16px",
                fontWeight: "700",
                marginBottom: "4px"
              }}>{t.name}</div>
              <div style={{ color: "#64748b", fontSize: "12px" }}>{t.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        background: "#0a1628",
        padding: "24px 40px",
        textAlign: "center",
        borderTop: "1px solid rgba(255,255,255,0.05)"
      }}>
        <span style={{ color: "#334155", fontSize: "13px" }}>
          ACTORYX EMS · Built with React + FastAPI + MongoDB
        </span>
      </div>
    </div>
  );
}