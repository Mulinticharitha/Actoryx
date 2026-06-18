import { useParams } from "react-router-dom";

function EmployeeDetails() {
  const { id } = useParams();

  return (
    <>
      <h1>Employee Details</h1>

      <div className="card">
        Employee ID: {id}
      </div>
    </>
  );
}

export default EmployeeDetails;