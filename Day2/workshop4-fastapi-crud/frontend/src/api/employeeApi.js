const BASE = import.meta.env.VITE_API_URL;

export const getEmployees = () =>
  fetch(`${BASE}/employees`).then(r => r.json());

export const getArchived = () =>
  fetch(`${BASE}/employees/archived`).then(r => r.json());

export const createEmployee = (data) =>
  fetch(`${BASE}/employees`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const updateEmployee = (id, data) =>
  fetch(`${BASE}/employees/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const deleteEmployee = (id) =>
  fetch(`${BASE}/employees/${id}`, { method: "DELETE" }).then(r => r.json());

export const restoreEmployee = (id) =>
  fetch(`${BASE}/employees/${id}/restore`, { method: "PUT" }).then(r => r.json());