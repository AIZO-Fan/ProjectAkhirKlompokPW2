import { useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [level, setLevel] = useState("dokter"); // default aman

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/register", {
        name,
        email,
        password,
        password_confirmation: password,
        level, // ✅ kirim level
      });
      window.location.href = "/login";
    } catch {
      alert("Register gagal");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">

              <h4 className="text-center mb-3">Register</h4>

              <form onSubmit={submit}>
                <div className="mb-3">
                  <label>Nama</label>
                  <input
                    className="form-control"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* ✅ PILIH LEVEL */}
                <div className="mb-3">
                  <label>Level</label>
                  <select
                    className="form-control"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  >
                    <option value="dokter">Dokter</option>
                    <option value="petugas">Petugas</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-control"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button className="btn btn-success w-100">
                  Register
                </button>
              </form>

              <p className="text-center mt-3">
                Sudah punya akun?{" "}
                <Link to="/login">Login</Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
