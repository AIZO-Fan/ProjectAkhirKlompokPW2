import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function DokterIndex() {
  const [dokters, setDokters] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await axiosClient.get("/dokters");
      setDokters(res.data);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil data dokter");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    fetchData();
  }, [navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus dokter?")) return;

    try {
      await axiosClient.delete(`/dokters/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus dokter");
    }
  };

  return (
    <div>
      {/* HEADER */}
      <div style={header}>
        <h2 style={{ color: "#1f6f43", margin: 0 }}>Data Dokter</h2>

        <button
          type="button"
          onClick={() => navigate("/dokter/create")}
          style={btnAdd}
        >
          + Tambah
        </button>
      </div>

      {/* TABLE */}
      <div style={card}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={thead}>
              <th style={th}>Nama Dokter</th>
              <th style={th}>Spesialis</th>
              <th style={th}>No Telp</th>
              <th style={{ ...th, textAlign: "center" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {dokters.length === 0 ? (
              <tr>
                <td colSpan={4} style={empty}>
                  Belum ada data dokter
                </td>
              </tr>
            ) : (
              dokters.map((d) => (
                <tr key={d.id}>
                  <td style={td}>{d.nama_dokter}</td>
                  <td style={td}>{d.spesialis}</td>
                  <td style={td}>{d.no_telp}</td>
                  <td style={{ ...td, textAlign: "center" }}>
                    <div style={aksi}>
                      <button
                        onClick={() => navigate(`/dokter/edit/${d.id}`)}
                        style={btnEdit}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(d.id)}
                        style={btnDelete}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===== STYLE ===== */

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const card = {
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 6px 16px rgba(0,0,0,.06)",
  overflow: "hidden",
};

const thead = {
  background: "#1f6f43",
  color: "#fff",
};

const th = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: 600,
};

const td = {
  padding: "14px 16px",
  borderBottom: "1px solid #eee",
};

const empty = {
  padding: 24,
  textAlign: "center",
  color: "#777",
};

const btnAdd = {
  background: "#1f6f43",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  cursor: "pointer",
  fontSize: 14,

  width: "fit-content",
  alignSelf: "flex-start",
};

const aksi = {
  display: "flex",
  justifyContent: "center",
  gap: 8,
};

const btnEdit = {
  background: "#f0ad4e",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  fontSize: 13,
  cursor: "pointer",
};

const btnDelete = {
  background: "#dc3545",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  fontSize: 13,
  cursor: "pointer",
};
