import Table from "../../Components/Table";

function Attendance() {
  const columns = [
    { header: "Student Name", accessor: "name" },
    { header: "Date", accessor: "date" },
    { header: "Status", accessor: "status" },
  ];

  const data = [
    { name: "John Doe", date: "2026-06-20", status: "Present" },
    { name: "Jane Smith", date: "2026-06-20", status: "Absent" },
    { name: "Michael Brown", date: "2026-06-20", status: "Present" },
  ];

  const actions = [
    { label: "Edit", className: "edit-btn", onClick: (row) => alert(`Edit ${row.name}`) },
    { label: "Delete", className: "delete-btn", onClick: (row) => alert(`Delete ${row.name}`) },
  ];

  return (
    <div>
      <h1>Attendance</h1>
      <Table columns={columns} data={data} actions={actions} />
    </div>
  );
}

export default Attendance;
