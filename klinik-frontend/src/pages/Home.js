import { useNavigate } from "react-router-dom";

/* STYLE BUTTON */
const btnLogout = {
  background: "#dc3545",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  cursor: "pointer",
  fontSize: 14,
  whiteSpace: "nowrap",
  width: "auto",
  minWidth: "unset",
};


export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("TOKEN");
    navigate("/login");
  };

  return (
    <div>

      {/* HEADER */}
      <section className="mb-5 d-flex justify-content-between align-items-start">
        <div>
          <h2 className="fw-semibold text-dark">Dashboard Klinik</h2>
          <p className="text-muted mb-0">
            Sistem manajemen klinik — ringkasan data dan informasi operasional
          </p>
        </div>

        <button style={btnLogout} onClick={handleLogout} >
          Logout
        </button>
      </section>

      {/* STATISTICS */}
      <section className="mb-5">
        <div className="row g-4">
          <StatCard title="Dokter Aktif" value="12" />
          <StatCard title="Total Pasien" value="120" />
          <StatCard title="Stok Obat" value="45" />
        </div>
      </section>

      {/* ACTIVITY */}
      <section className="mb-5">
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <h5 className="fw-semibold mb-3">Aktivitas Terakhir</h5>

            <Activity text="Pasien Ahmad terdaftar" />
            <Activity text="Dokter Sinta memperbarui jadwal" />
            <Activity text="Stok obat Amoxicillin bertambah" />
            <Activity text="Pasien Rina menyelesaikan pemeriksaan" />
          </div>
        </div>
      </section>

    </div>
  );
}

/* ===== COMPONENTS ===== */

function StatCard({ title, value }) {
  return (
    <div className="col-md-4">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-body">
          <small className="text-muted">{title}</small>
          <h3 className="fw-semibold mt-2" style={{ color: "#2e7d32" }}>
            {value}
          </h3>
        </div>
      </div>
    </div>
  );
}

function Activity({ text }) {
  return (
    <div className="d-flex align-items-center py-2 border-bottom">
      <span
        className="me-3 rounded-circle"
        style={{
          width: 8,
          height: 8,
          backgroundColor: "#2e7d32",
        }}
      />
      <span className="text-muted">{text}</span>
    </div>
  );
}
