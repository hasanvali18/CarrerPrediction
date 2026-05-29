import { useNavigate } from "react-router-dom";

import "../styles/header.css";

function Header() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  const username =
    localStorage.getItem("username") || "User";

  return (

    <header className="main-header">

      <div className="header-left">

        <div className="logo-box">
          🚀
        </div>

        <div>

          <h1 className="logo-title">
            CareerAI
          </h1>

          <p className="logo-subtitle">
            AI Career Prediction
          </p>

        </div>

      </div>

      <div className="header-right">

        <div className="user-box">

          <div className="avatar">

            {
              username.charAt(0)
            }

          </div>

          <span className="username">

            {username}

          </span>

        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >

          Logout

        </button>

      </div>

    </header>

  );

}

export default Header;