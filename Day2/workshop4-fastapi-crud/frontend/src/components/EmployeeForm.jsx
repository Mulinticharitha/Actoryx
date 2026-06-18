import { useState, useEffect } from "react";

export default function EmployeeForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState({ name: "", role: "", department: "", email: "" });

  useEffect(() => {
    if (editing) setForm(editing);
    else setForm({ name: "", role: "", department: "", email: "" });
  }, [editing]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="form-card">
      <h2>{editing ? "Edit Employee" : "Add New Employee"}</h2>
      {["name","role","department","email"].map(f => (
        <div key={f} className="field">
          <label>{f.toUpperCase()}</label>
          <input name={f} value={form[f]} onChange={handle}
            placeholder={`e.g. ${f === "name" ? "Ravi Kumar" : f === "email" ? "ravi@actoryx.com" : f}`} />
        </div>
      ))}
      <div className="form-actions">
        <button className="btn-primary" onClick={() => onSubmit(form)}>
          {editing ? "Update" : "Add Employee"}
        </button>
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}