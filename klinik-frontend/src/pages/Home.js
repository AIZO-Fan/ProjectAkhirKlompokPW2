import { useEffect, useState } from "react";

/* ================= PAGE ================= */
export default function Home() {
  const [stats, setStats] = useState({
    dokter: 0,
    pasien: 0,
    stok_obat: 0,
    aktivitas: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("TOKEN");

      const res = await fetch("http://localhost:8000/api/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Gagal memuat dashboard", error);
    }
  };

  return (
    <div>
      {/* HEADER */}
      <section className="mb-5">
        <div>
          <h2 className="fw-semibold text-dark">Dashboard Klinik</h2>
          <p className="text-muted mb-0">
            Sistem manajemen klinik — ringkasan data dan informasi operasional
          </p>
        </div>
      </section>

      {/* STAT */}
      <section className="mb-5">
        <div className="row g-4">
          <StatCard title="Dokter Aktif" value={stats.dokter} />
          <StatCard title="Total Pasien" value={stats.pasien} />
          <StatCard title="Total Stok Obat" value={stats.stok_obat} />
        </div>
      </section>

      {/* ACTIVITY */}
      <section>
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <h5 className="fw-semibold mb-3">Aktivitas Terakhir</h5>

            {stats.aktivitas.length === 0 ? (
              <p className="text-muted">Belum ada aktivitas</p>
            ) : (
              stats.aktivitas.map((item, index) => (
                <Activity key={index} text={item} />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================= COMPONENTS ================= */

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
