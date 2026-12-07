import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../style/login.css";

function Login() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const email = formData.get("username").trim();
    const password = formData.get("password");

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        alert("Login successful");
        navigate("/dashboard");
      } else {
        setMessage(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login Error:", error);
      setMessage("Server error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <p>Welcome back! Please log in to your account.</p>

        {message && <p style={{ color: "red" }}>{message}</p>}

        <form className="login-form" onSubmit={handleLogin}>
          <label htmlFor="username">Email</label>

          <input
            id="username"
            name="username"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="button" className="forgot-password">
            Forgot Password?
          </button>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="login-divider">OR</div>

        <Link to="/register" className="register-btn">
          Create New Account
        </Link>
      </div>
    </div>
  );
}

export default Login;
