import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("TOKEN");
  const user = JSON.parse(localStorage.getItem("USER"));

  // NORMALISASI ROLE (INI KUNCI)
  const role = String(user?.level || user?.role || "").toLowerCase();

  if (!token || !user) return null;

  const logout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  const menu = [
    { path: "/", label: "Dashboard", roles: ["petugas", "dokter"] },
    { path: "/dokter", label: "Dokter", roles: ["petugas"] },
    { path: "/pasien", label: "Pasien", roles: ["petugas", "dokter"] },
    { path: "/obat", label: "Obat", roles: ["petugas", "dokter"] },
  ];

  return (
    <aside style={styles.sidebar}>
      {/* HEADER */}
      <div>
        <h5 style={{ marginBottom: 4 }}>Klinik App</h5>
        <small style={{ opacity: 0.8 }}>
          Login sebagai <b>{role}</b>
        </small>
      </div>

      <hr style={{ opacity: 0.3 }} />

      {/* MENU */}
      <nav>
        {menu
          .filter((m) => m.roles.includes(role))
          .map((m) => {
            const active = location.pathname === m.path;

            return (
              <Link
                key={m.path}
                to={m.path}
                style={{
                  ...styles.link,
                  background: active
                    ? "rgba(255,255,255,0.2)"
                    : "transparent",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {m.label}
              </Link>
            );
          })}
      </nav>

      {/* FOOTER */}
      <div style={{ marginTop: "auto" }}>
        <hr style={{ opacity: 0.3 }} />
        <button onClick={logout} style={styles.logout}>
          Logout
        </button>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 260,
    height: "100vh",
    background: "#1f6f43",
    color: "#fff",
    padding: 20,
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    top: 0,
    left: 0,
  },
  link: {
    display: "block",
    color: "#fff",
    padding: "10px 12px",
    borderRadius: 6,
    textDecoration: "none",
    marginBottom: 4,
    transition: "0.2s",
  },
  logout: {
    width: "100%",
    padding: 8,
    border: "none",
    backgroundColor: "#dc3545",
    borderRadius: 6,
    cursor: "pointer",
  },
};
