import { useEffect, useState, useContext } from "react";
import api from "../apis/api";
import { AuthContext } from "../context/AuthContext";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

function UserDetails() {
  const { token } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) return navigate("/login");

    api
      .get(`/users/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setUser(res.data))
      .catch(() => toast.error("Unable to load user details"));
  }, [id, token]);

  if (!user) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Navbar />

      <div className="container py-4" style={{ minHeight: "100vh", minWidth:"100vw" }}>

        <button className="btn btn-secondary mb-3" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>

        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-sm-12">
            <div className="card shadow p-4">
              <h3 className="mb-4 text-center">User Details</h3>

              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>City:</strong> {user.city}</p>
              <p><strong>Country:</strong> {user.country}</p>

              <p>
                <strong>Role:</strong>
                <span className="badge bg-primary ms-2">{user.role}</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default UserDetails;
