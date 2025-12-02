import { useState } from "react";
import api from "../apis/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    country: "",
    role: "User",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", form);
      toast.success("Registration Successful!");
      navigate("/login");
    } catch (err) {
      toast.error("Error occurred during registration.");
    }
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", minWidth:"100vw" }}
    >
      <div className="card shadow p-4" style={{ maxWidth: "450px", width: "100%" }}>
        <h3 className="text-center mb-4">Register</h3>

        <form onSubmit={submitRegister}>
          
          <div className="mb-3">
            <label>Name</label>
            <input 
              name="name"
              className="form-control"
              onChange={handleChange}
              required 
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input 
              name="email"
              type="email"
              className="form-control"
              onChange={handleChange}
              required 
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input 
              name="password"
              type="password"
              className="form-control"
              onChange={handleChange}
              required 
            />
          </div>

          <div className="mb-3">
            <label>Phone</label>
            <input 
              name="phone"
              className="form-control"
              onChange={handleChange}
              required 
            />
          </div>

          <div className="mb-3">
            <label>City</label>
            <input 
              name="city"
              className="form-control"
              onChange={handleChange}
              required 
            />
          </div>

          <div className="mb-3">
            <label>Country</label>
            <input 
              name="country"
              className="form-control"
              onChange={handleChange}
              required 
            />
          </div>

          <div className="mb-3">
            <label>Role</label>
            <select 
              name="role"
              className="form-select"
              onChange={handleChange}
            >
              <option>User</option>
              <option>Admin</option>
            </select>
          </div>

          <button className="btn btn-success w-100">Register</button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
