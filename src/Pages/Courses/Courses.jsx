import { useState, useEffect } from "react";
import axios from "axios";
import "./courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch courses on load
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCourses(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch courses");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/courses/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        alert("Course updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/courses", formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        alert("Course added successfully!");
      }
      setFormData({ title: "", description: "" });
      setEditingId(null);
      fetchCourses();
    } catch (err) {
      console.error(err);
      alert("Failed to save course");
    }
  };

  const handleEdit = (course) => {
    setFormData({ title: course.title, description: course.description });
    setEditingId(course._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Course deleted successfully!");
      fetchCourses();
    } catch (err) {
      console.error(err);
      alert("Failed to delete course");
    }
  };

  return (
    <div className="courses">
      <h1>Courses Management</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="course-form">
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Course Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn">
          {editingId ? "Update Course" : "Add Course"}
        </button>
      </form>

      {/* Table */}
      <table className="course-table">
        <thead>
          <tr>
            <th>Title</th><th>Description</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td>{course.title}</td>
              <td>{course.description}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(course)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(course._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {courses.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>No courses found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Courses;
