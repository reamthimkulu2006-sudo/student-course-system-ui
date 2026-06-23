import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/profile", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setUsername(res.data.username);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    // Only fetch if logged in
    if (localStorage.getItem("token")) {
      fetchProfile();
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear token
    alert("You have been logged out.");
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="navbar">
      <h2 className="logo">School System</h2>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/students">Students</Link></li>
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/lessons">Lessons</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/login" className="auth-btn">Sign In</Link></li>
        <li><Link to="/register" className="auth-btn">Sign Up</Link></li>
        <li><Link to="/attendance">Attendance</Link></li>
        <li><Link to="/grades">Grades</Link></li>
        <li><Link to="/settings">Settings</Link></li>

        {username && (
          <li className="welcome-text">Welcome, {username}</li>
        )}
        <li>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
