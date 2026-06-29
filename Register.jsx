import React, { useState } from "react";
import "./Register.css";

const Register = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (
      !user.name ||
      !user.email ||
      !user.password ||
      !user.confirmPassword
    ) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      setMessage("❌ Passwords do not match.");
      return;
    }

    // Save to Local Storage
    localStorage.setItem("user", JSON.stringify(user));

    setMessage("✅ Registration Successful!");

    setUser({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="register-container">
      <form className="register-card" onSubmit={handleRegister}>
        <h1>Create Account 🚀</h1>
        <p>Join our E-Learning Platform</p>

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={user.name}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter password"
            value={user.password}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm password"
            value={user.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <div className="checkbox">
          <input
            type="checkbox"
            onChange={() => setShowPassword(!showPassword)}
          />
          <span> Show Password</span>
        </div>

        <button type="submit" className="register-btn">
          Create Account
        </button>

        {message && <p className="message">{message}</p>}

        <div className="login-link">
          <p>
            Already have an account?{" "}
            <a href="/login">Login</a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;