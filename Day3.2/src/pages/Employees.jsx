import { useState } from "react";

export default function Employees() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "John", role: "Developer" },
    { id: 2, name: "Alice", role: "Tester" },
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const addEmployee = () => {
    if (!name || !role) return;

    const newEmployee = {
      id: employees.length + 1,
      name,
      role,
    };

    setEmployees([...employees, newEmployee]);
    setName("");
    setRole("");
  };

  return (
    <div className="card">
      <h2>Employees</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button onClick={addEmployee}>
          Add Employee
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}