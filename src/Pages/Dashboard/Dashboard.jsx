import { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import {
  FaUsers,
  FaBook,
  FaClipboardList,
} from "react-icons/fa";

import "./dashboard.css";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale
);

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    lessons: 0,
  });

  const [courseData, setCourseData] = useState([]);
  const [lessonData, setLessonData] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const studentsRes = await axios.get(
        "http://localhost:5000/api/students",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const coursesRes = await axios.get(
        "http://localhost:5000/api/courses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const lessonsRes = await axios.get(
        "http://localhost:5000/api/lessons",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudents(studentsRes.data);

      setStats({
        students: studentsRes.data.length,
        courses: coursesRes.data.length,
        lessons: lessonsRes.data.length,
      });

      const courseCounts = coursesRes.data.map((course) => ({
        title: course.title,
        count: studentsRes.data.filter(
          (student) => student.course === course.title
        ).length,
      }));

      setCourseData(courseCounts);

      const lessonCounts = coursesRes.data.map((course) => ({
        title: course.title,
        count: lessonsRes.data.filter(
          (lesson) => lesson.courseId === course._id
        ).length,
      }));

      setLessonData(lessonCounts);
    } catch (err) {
      console.error("Dashboard Error:", err);
      alert("Failed to fetch dashboard data");
    }
  };

  const barData = {
    labels: courseData.map((course) => course.title),
    datasets: [
      {
        label: "Students per Course",
        data: courseData.map((course) => course.count),
        backgroundColor: "#42a5f5",
      },
    ],
  };

  const pieData = {
    labels: lessonData.map((lesson) => lesson.title),
    datasets: [
      {
        label: "Lessons per Course",
        data: lessonData.map((lesson) => lesson.count),
        backgroundColor: [
          "#0d47a1",
          "#1976d2",
          "#42a5f5",
          "#64b5f6",
          "#90caf9",
        ],
      },
    ],
  };

  return (
    <div className="dashboard">
      <h1>🎓 Dashboard</h1>

      <p className="dashboard-subtitle">
        Welcome to your School Course Management Dashboard
      </p>

      <div className="stats">
        <div className="card">
          <FaUsers className="card-icon" />
          <h3>Total Students</h3>
          <p>{stats.students}</p>
        </div>

        <div className="card">
          <FaBook className="card-icon" />
          <h3>Courses Offered</h3>
          <p>{stats.courses}</p>
        </div>

        <div className="card">
          <FaClipboardList className="card-icon" />
          <h3>Lessons Scheduled</h3>
          <p>{stats.lessons}</p>
        </div>
      </div>

      <div className="charts">
        <div className="chart-card">
          <h2>Students per Course</h2>
          <Bar data={barData} />
        </div>

        <div className="chart-card">
          <h2>Lessons per Course</h2>
          <Pie data={pieData} />
        </div>
      </div>

      <div className="summary-section">
        <h2>Quick Summary</h2>

        <div className="summary-grid">
          <div className="summary-card">
            <h3>Students</h3>
            <p>{stats.students} registered students</p>
          </div>

          <div className="summary-card">
            <h3>Courses</h3>
            <p>{stats.courses} active courses</p>
          </div>

          <div className="summary-card">
            <h3>Lessons</h3>
            <p>{stats.lessons} scheduled lessons</p>
          </div>
        </div>
      </div>

      <div className="students-section">
        <h2>Student List</h2>

        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;