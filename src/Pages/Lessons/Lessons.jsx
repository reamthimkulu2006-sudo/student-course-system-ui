import { useState, useEffect } from "react";
import axios from "axios";
import "./lessons.css";

function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    courseId: "",
    studentId: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch lessons, courses, and students on load
  useEffect(() => {
    fetchLessons();
    fetchCourses();
    fetchStudents();
  }, []);

  const fetchLessons = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lessons", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setLessons(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch lessons");
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/lessons/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        alert("Lesson updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/lessons", formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        alert("Lesson added successfully!");
      }
      setFormData({ title: "", date: "", courseId: "", studentId: "" });
      setEditingId(null);
      fetchLessons();
    } catch (err) {
      console.error(err);
      alert("Failed to save lesson");
    }
  };

  const handleEdit = (lesson) => {
    setFormData({
      title: lesson.title,
      date: lesson.date.split("T")[0], // format date for input
      courseId: lesson.courseId,
      studentId: lesson.studentId,
    });
    setEditingId(lesson._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lesson?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/lessons/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Lesson deleted successfully!");
      fetchLessons();
    } catch (err) {
      console.error(err);
      alert("Failed to delete lesson");
    }
  };

  return (
    <div className="lessons">
      <h1>Lessons Scheduler</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="lesson-form">
        <input
          type="text"
          name="title"
          placeholder="Lesson Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <select name="courseId" value={formData.courseId} onChange={handleChange} required>
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>{c.title}</option>
          ))}
        </select>
        <select name="studentId" value={formData.studentId} onChange={handleChange} required>
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>
        <button type="submit" className="btn">
          {editingId ? "Update Lesson" : "Add Lesson"}
        </button>
      </form>

      {/* Table */}
      <table className="lesson-table">
        <thead>
          <tr>
            <th>Title</th><th>Date</th><th>Course</th><th>Student</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((lesson) => (
            <tr key={lesson._id}>
              <td>{lesson.title}</td>
              <td>{new Date(lesson.date).toLocaleDateString()}</td>
              <td>{lesson.courseTitle || "N/A"}</td>
              <td>{lesson.studentName || "N/A"}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(lesson)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(lesson._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {lessons.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>No lessons scheduled</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Lessons;
