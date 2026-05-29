import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../styles/auth.css";

function Signup() {

  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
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

  // Signup Function
  const handleSignup = async () => {

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.password
    ) {

      alert("Please fill all fields");

      return;

    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/signup",
        formData
      );

      alert(response.data.message);

      // Navigate to login page
      navigate("/");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Signup Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>
          🚀 Create Account
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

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

        <button onClick={handleSignup}>

          {
            loading
              ? "Creating Account..."
              : "Signup"
          }

        </button>

        <p className="auth-text">
          Already have account?
        </p>

        <button
          className="secondary-btn"
          onClick={() => navigate("/")}
        >
          Login
        </button>

      </div>

    </div>

  );

}

export default Signup;