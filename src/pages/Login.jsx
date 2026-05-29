import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../styles/auth.css";

function Login() {

  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Loading State
  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // Login Function
  const handleLogin = async () => {

    // Validation
    if (
      !formData.email ||
      !formData.password
    ) {

      alert("Please fill all fields");

      return;

    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/login",
        formData
      );

      // Save user in localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      alert(response.data.message);

      // Navigate Dashboard
      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>
          🚀 CareerAI Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button onClick={handleLogin}>

          {
            loading
              ? "Logging in..."
              : "Login"
          }

        </button>

        <p className="auth-text">
          Don't have account?
        </p>

        <button
          className="secondary-btn"
          onClick={() => navigate("/signup")}
        >
          Signup
        </button>

      </div>

    </div>

  );

}

export default Login;