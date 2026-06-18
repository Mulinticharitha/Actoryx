import { useState, useEffect } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import {
  getEmployees,
  getArchived,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  restoreEmployee,
} from "./api/employeeApi";

import "./App.css";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [archived, setArchived] = useState([]);
  const [tab, setTab] = useState("active");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const refresh = async () => {
    setEmployees(await getEmployees());
    setArchived(await getArchived());
  };

  useEffect(() => {
    refresh();
  }, []);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleSubmit = async (data) => {
    if (editing) {
      await updateEmployee(editing.id, data);
    } else {
      await createEmployee(data);
    }

    setShowForm(false);
    setEditing(null);

    refresh();

    notify(editing ? "Employee updated!" : "Employee added!");
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    refresh();
    notify("Employee archived!");
  };

  const handleRestore = async (id) => {
    await restoreEmployee(id);
    refresh();
    notify("Employee restored!");
  };

  const filtered = (tab === "active" ? employees : archived).filter((e) =>
    `${e.name} ${e.role} ${e.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>ACTORYX</h2>

        <button
          className={tab === "active" ? "menu active" : "menu"}
          onClick={() => setTab("active")}
        >
          👥 Employees
        </button>

        <button
          className={tab === "archived" ? "menu active" : "menu"}
          onClick={() => setTab("archived")}
        >
          🗂 Archived
        </button>
      </aside>

      {/* Main Content */}
      <div className="content">
        <header>
          <div className="brand">Employee Portal</div>

          <span className="badge-header">
            {employees.length + archived.length} Records
          </span>
        </header>

        <main>
          {/* Stats */}
          <div className="stats">
            <div className="stat-card">
              <h2>{employees.length}</h2>
              <p>Active Employees</p>
            </div>

            <div className="stat-card">
              <h2>{archived.length}</h2>
              <p>Archived Employees</p>
            </div>

            <div className="stat-card">
              <h2>{employees.length + archived.length}</h2>
              <p>Total Employees</p>
            </div>
          </div>

          {/* Toolbar */}
          <div className="toolbar">
            <input
              className="search"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn-primary"
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
            >
              + Add Employee
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <EmployeeForm
              editing={editing}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
            />
          )}

          {/* Table */}
          <EmployeeTable
            employees={filtered}
            archived={tab === "archived"}
            onEdit={(employee) => {
              setEditing(employee);
              setShowForm(true);
            }}
            onDelete={handleDelete}
            onRestore={handleRestore}
          />

          {/* Toast */}
          {toast && <div className="toast">{toast}</div>}
        </main>
      </div>
    </div>
  );
}