import { useState, useEffect } from "react";
import axios from "axios";
import "./students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", course: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch students on load
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch students");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/students/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        alert("Student updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/students", formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        alert("Student added successfully!");
      }
      setFormData({ name: "", email: "", course: "" });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Failed to save student");
    }
  };

  const handleEdit = (student) => {
    setFormData({ name: student.name, email: student.email, course: student.course });
    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Student deleted successfully!");
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Failed to delete student");
    }
  };

  return (
    <div className="students">
      <h1>Students Management</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn">
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* Table */}
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Course</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(student)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(student._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
