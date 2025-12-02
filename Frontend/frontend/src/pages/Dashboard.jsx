import { useEffect, useState, useContext } from "react";
import api from "../apis/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

function Dashboard() {
  const { user, token, logout } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token]);

  const loadUsers = () => {
    if (user?.role !== "Admin") return;

    api
      .get("/users", {
        headers: { Authorization: `Bearer ${token}` },
        params: { search, country },
      })
      .then((res) => setUsers(res.data.users))
      .catch(() => toast.error("Error fetching users"));
  };

  useEffect(() => {
    loadUsers();
  }, [search, country, user]);

  return (
    <>
      <Navbar />

      <div className="container py-4" style={{ minHeight: "100vh", minWidth:"100vw" }}>

        <div className="row">
          <div className="col-12 d-flex justify-content-between align-items-center mb-3">
            <h2 className="m-0">Dashboard</h2>
            <button className="btn btn-danger" onClick={() => { logout(); navigate("/login"); }}>
              Logout
            </button>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-sm-12">
            <div className="card shadow p-3 mb-4">
              <h4>Welcome, {user?.name}</h4>
              <p className="text-muted">{user?.email} — {user?.role}</p>
            </div>
          </div>
        </div>

        {user?.role === "Admin" ? (
          <div className="card shadow p-3">

            <h4 className="mb-3">All Users</h4>

            <div className="row">
              <div className="col-md-6 mb-2">
                <input className="form-control" placeholder="Search name/email"
                  value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>

              <div className="col-md-6 mb-2">
                <input className="form-control" placeholder="Filter by country"
                  value={country} onChange={(e) => setCountry(e.target.value)} />
              </div>
            </div>

            <div className="table-responsive mt-3">
              <table className="table table-striped table-hover">
                <thead className="table-primary">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Country</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/user/${u._id}`)}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.country}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        ) : (
          <div className="alert alert-info mt-4 text-center">
            You are a normal user. Only Admin can view user list.
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;
