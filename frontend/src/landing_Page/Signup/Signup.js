import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./signup.css";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  const { name, email, password, confirmPassword } = formData;

  if (!name.trim() || !email.trim() || !password || !confirmPassword) {
    setError("Please fill in all fields.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("Please enter a valid email address.");
    return;
  }

  if (password.length < 8) {
    setError("Password must contain at least 8 characters.");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  try {
    setLoading(true);
    setError("");
    setSuccess("");

    const response = await axios.post(
      "http://localhost:3002/signup",
      {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      }
    );

    setSuccess(response.data.message);

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  } catch (error) {
    setError(
      error.response?.data?.message ||
      "Signup failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="signup-page">
      <div className="signup-container">

        <div className="signup-brand">
          <img
            src="/media/images/logo kubera.png"
            alt="Kubera logo"
          />
          <h2>Kubera</h2>
        </div>

        <div className="signup-heading">
          <h1>Create your account</h1>
          <p>Start your investing journey with Kubera.</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>

          <div className="signup-form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div className="signup-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="signup-form-group">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>

          <div className="signup-form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          <label className="signup-show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show passwords
          </label>

          {error && (
            <p className="signup-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="signup-success" role="status">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="signup-button"
            disabled={loading}
            >
            {loading ? "Creating account..." : "Create Account"}
          </button>

        </form>

        <p className="signup-login">
          Already have an account?{" "}
          <Link to="http://localhost:3000/login">Log in</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;