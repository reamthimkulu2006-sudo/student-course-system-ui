import Table from "../../Components/Table";

function Grades() {
  const columns = [
    { header: "Student Name", accessor: "name" },
    { header: "Course", accessor: "course" },
    { header: "Grade", accessor: "grade" },
  ];

  const data = [
    { name: "John Doe", course: "Mathematics", grade: "A" },
    { name: "Jane Smith", course: "Science", grade: "B+" },
    { name: "Michael Brown", course: "History", grade: "A-" },
  ];

  const actions = [
    { label: "Edit", className: "edit-btn", onClick: (row) => alert(`Edit grade for ${row.name}`) },
    { label: "Delete", className: "delete-btn", onClick: (row) => alert(`Delete grade for ${row.name}`) },
  ];

  return (
    <div>
      <h1>Grades</h1>
      <Table columns={columns} data={data} actions={actions} />
    </div>
  );
}

export default Grades;
