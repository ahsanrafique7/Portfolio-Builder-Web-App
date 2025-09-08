import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Forms.scss";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    
    if (error) setError("");
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return false;
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }

    return true;
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  setLoading(true);
  setError("");

  try {
    const response = await axios.post(
      "http://localhost:5000/api/login",
      {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      },
      {
        timeout: 15000,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    
    if (response.data && response.data.success) {
      console.log("✅ Login successful:", response.data);

      
      const token = response.data.token || "authenticated";
      const userData = response.data.user || {
        id: response.data.userId,
        name: response.data.name || formData.email.split("@")[0],
        email: formData.email,
      };

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("token", token);
      storage.setItem("user", JSON.stringify(userData));

      
      setFormData({
        email: "",
        password: "",
      });
      setRememberMe(false);

      
      console.log("🎉 Welcome back!");

      
      navigate("/dashboard");

    } else {
      setError("Invalid login response from server");
    }

  } catch (error) {
    console.error("❌ Login error:", error);

    if (error.code === "ECONNABORTED") {
      setError("Request timeout. Please check your connection and try again.");
    } else if (error.code === "ECONNREFUSED" || error.code === "ERR_NETWORK") {
      setError("Cannot connect to server. Please make sure the server is running on port 5000.");
    } else if (error.response?.status === 400) {
      
      if (error.response.data.error === "INVALID_CREDENTIALS") {
        setError("Invalid email or password. Please check your credentials.");
      } else if (error.response.data.error === "MISSING_FIELDS") {
        setError("Please fill in all required fields.");
      } else if (error.response.data.error === "USER_NOT_FOUND") {
        setError("No account found with this email. Please sign up first.");
      } else if (error.response.data.error === "INVALID_PASSWORD") {
        setError("Incorrect password. Please try again.");
      } else {
        setError(error.response.data.message || "Invalid login credentials.");
      }
    } else if (error.response?.status === 401) {
      setError("Invalid email or password. Please check your credentials.");
    } else if (error.response?.status === 403) {
      setError("Account is temporarily locked. Please try again later.");
    } else if (error.response?.status === 429) {
      setError("Too many login attempts. Please try again later.");
    } else if (error.response?.status === 500) {
      setError("Server error occurred. Please try again later.");
    } else if (error.response?.data?.message) {
      setError(error.response.data.message);
    } else {
      setError("Login failed. Please check your connection and try again.");
    }
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="auth-wrapper">
      <div className="auth-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>

      <header className="auth-header">
        <Link to="/" className="auth-logo">
          <i className="fas fa-code"></i>
          FolioAura
        </Link>
      </header>

      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-card-header">
            <h1>Welcome Back</h1>
            <p>Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="alert alert-error">
                <i className="fas fa-exclamation-circle"></i>
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <i className="fas fa-envelope input-icon"></i>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <i className="fas fa-lock input-icon"></i>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  disabled={loading}
                  minLength={6}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                >
                  <i
                    className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                  ></i>
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-wrapper">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading} 
                />
                <span className="checkmark"></span>
                Remember me
              </label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className={`auth-btn primary ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Signing in...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i>
                  Sign In
                </>
              )}
            </button>

            <div className="divider">
              <span>or</span>
            </div>

            <button
              type="button"
              className="auth-btn secondary"
              disabled={loading}
            >
              <i className="fab fa-google"></i>
              Continue with Google
            </button>

            <div className="auth-footer">
              <p>
                Don't have an account?
                <Link to="/signup" className="auth-link">
                  Create one here
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="auth-side">
          <div className="testimonial">
            <h3>Join thousands of creators</h3>
            <p>
              "FolioAura helped me create a stunning portfolio that landed me my
              dream job. The platform is incredibly intuitive and professional."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <i className="fas fa-user"></i>
              </div>
              <div className="author-info">
                <strong>Junaid Rafique</strong>
                <span>Web Developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;