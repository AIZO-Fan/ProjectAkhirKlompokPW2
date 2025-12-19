import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axiosClient.post("/login", {
        email,
        password,
      });

      // SIMPAN AUTH DATA
      localStorage.setItem("TOKEN", res.data.token);
      localStorage.setItem("USER", JSON.stringify(res.data.user));

      // REDIRECT TANPA RELOAD
      navigate("/", { replace: true });

    } catch (err) {
      alert("Email atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">

              <h4 className="text-center mb-3">Login Klinik</h4>

              <form onSubmit={submit}>
                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  className="btn btn-success w-100"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Login"}
                </button>
              </form>

              <p className="text-center mt-3">
                Belum punya akun?{" "}
                <Link to="/register">Register di sini</Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
