import { useState, useContext } from "react";
import api from "../apis/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const { saveAuthData } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);

      saveAuthData(res.data.user, res.data.token);
      toast.success("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" 
      style={{ minHeight: "100vh", minWidth:"100vw" }}
      >
      
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={submitLogin}>
          <div className="mb-3">
            <label>Email</label>
            <input name="email" type="email" className="form-control" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input name="password" type="password" className="form-control" onChange={handleChange} required />
          </div>

          <button className="btn btn-primary w-100">Login</button>
        </form>

        <p className="text-center mt-3">
          Don’t have an account?
          <span className="text-primary" style={{ cursor: "pointer" }} onClick={() => navigate("/register")}>
            {" "}Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
