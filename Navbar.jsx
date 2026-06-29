import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">🎓 EduFlex</Link>
      </div>
      
      {/* Menu items */}
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/courses" onClick={() => setIsOpen(false)}>Courses</Link>
        
        
        {isLoggedIn ? (
          <>
            <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
            <Link to="/mycourses" onClick={() => setIsOpen(false)}>My Courses</Link>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-link" onClick={() => setIsOpen(false)}>Login</Link>
            <Link to="/register" className="register-btn" onClick={() => setIsOpen(false)}>Sign Up</Link>
          </>
        )}
      </div>

      {/* Mobile Hamburger Menu */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
}

export default Navbar;