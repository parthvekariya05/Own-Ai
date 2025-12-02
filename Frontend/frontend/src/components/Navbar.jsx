import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-dark bg-dark px-3 navbar-expand-lg">
      <span className="navbar-brand fw-bold">User Management Panel</span>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item me-3 text-white">
            Welcome, <b>{user?.name}</b>
          </li>

          <li className="nav-item">
            <button
              className="btn btn-outline-light"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
