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
import "./dashboard.css";

ChartJS.register(Title, Tooltip, Legend, ArcElement, BarElement, CategoryScale, LinearScale);

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    lessons: 0,
  });

  const [courseData, setCourseData] = useState([]);
  const [lessonData, setLessonData] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const studentsRes = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const coursesRes = await axios.get("http://localhost:5000/api/courses", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const lessonsRes = await axios.get("http://localhost:5000/api/lessons", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      setStats({
        students: studentsRes.data.length,
        courses: coursesRes.data.length,
        lessons: lessonsRes.data.length,
      });

      // Example: count students per course
      const courseCounts = coursesRes.data.map((c) => ({
        title: c.title,
        count: studentsRes.data.filter((s) => s.course === c.title).length,
      }));
      setCourseData(courseCounts);

      // Example: lessons per course
      const lessonCounts = coursesRes.data.map((c) => ({
        title: c.title,
        count: lessonsRes.data.filter((l) => l.courseId === c._id).length,
      }));
      setLessonData(lessonCounts);

    } catch (err) {
      console.error(err);
      alert("Failed to fetch dashboard stats");
    }
  };

  const barData = {
    labels: courseData.map((c) => c.title),
    datasets: [
      {
        label: "Students per Course",
        data: courseData.map((c) => c.count),
        backgroundColor: "#42a5f5",
      },
    ],
  };

  const pieData = {
    labels: lessonData.map((l) => l.title),
    datasets: [
      {
        label: "Lessons per Course",
        data: lessonData.map((l) => l.count),
        backgroundColor: ["#0d47a1", "#1976d2", "#42a5f5", "#64b5f6", "#bbdefb"],
      },
    ],
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats">
        <div className="card">Total Students: {stats.students}</div>
        <div className="card">Courses Offered: {stats.courses}</div>
        <div className="card">Lessons Scheduled: {stats.lessons}</div>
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
    </div>
  );
}

export default Dashboard;
