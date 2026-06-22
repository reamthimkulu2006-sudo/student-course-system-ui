import { Routes, Route, Link } from "react-router-dom";
import Login from "./Pages/Login/login";
import Register from "./Pages/Register/register";
import "./App.css";

function Home() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Student Course Management System</h1>

        <p>
          Manage students, courses, registrations, and academic records
          through one centralized platform.
        </p>

        <div className="hero-buttons">
          <Link to="/login">
            <button className="btn-login">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="btn-register">
              Register
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;