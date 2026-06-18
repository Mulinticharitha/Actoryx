export default function EmployeeTable({ employees, onEdit, onDelete, archived, onRestore }) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th><th>NAME</th><th>ROLE</th><th>DEPARTMENT</th><th>EMAIL</th><th>ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((e, i) => (
          <tr key={e.id}>
            <td className="muted">{i + 1}</td>
            <td><strong>{e.name}</strong></td>
            <td>{e.role}</td>
            <td><span className="badge">{e.department}</span></td>
            <td>{e.email}</td>
            <td>
              {archived ? (
                <button className="btn-restore" onClick={() => onRestore(e.id)}>Restore</button>
              ) : (
                <>
                  <button className="btn-edit" onClick={() => onEdit(e)}>Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(e.id)}>Archive</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}