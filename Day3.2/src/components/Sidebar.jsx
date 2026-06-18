import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const { pathname } = useLocation();

  return (
    <div className="sidebar">
      <h2>Workshop 6</h2>

      <Link className={pathname === "/" ? "active" : ""} to="/">
        Home
      </Link>

      <Link className={pathname === "/about" ? "active" : ""} to="/about">
        About
      </Link>

      <Link className={pathname === "/dashboard" ? "active" : ""} to="/dashboard">
        Dashboard
      </Link>

      <Link className={pathname === "/employees" ? "active" : ""} to="/employees">
        Employees
      </Link>

      <Link className={pathname === "/contact" ? "active" : ""} to="/contact">
        Contact
      </Link>
    </div>
  );
}

export default Sidebar;