import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function ObatIndex() {
  const [obats, setObats] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("USER"));
  const level = user?.level; // ✅ FIX
  const isDokter = level === "dokter";

  const fetchData = async () => {
    try {
      const res = await axiosClient.get("/obats");
      setObats(res.data);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil data obat");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus obat?")) return;

    try {
      await axiosClient.delete(`/obats/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus obat");
    }
  };

  return (
    <div>
      <div style={header}>
        <h2 style={{ color: "#1f6f43" }}>Data Obat</h2>

        {!isDokter && (
          <button onClick={() => navigate("/obat/create")} style={btnAdd}>
            + Tambah
          </button>
        )}
      </div>

      <div style={card}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={thead}>
              <th style={th}>Nama</th>
              <th style={th}>Jenis</th>
              <th style={th}>Dosis</th>
              <th style={th}>Stok</th>
              {!isDokter && <th style={{ ...th, textAlign: "center" }}>Aksi</th>}
            </tr>
          </thead>

          <tbody>
            {obats.length === 0 ? (
              <tr>
                <td colSpan={5} style={empty}>
                  Belum ada data
                </td>
              </tr>
            ) : (
              obats.map((o) => (
                <tr key={o.id}>
                  <td style={td}>{o.nama_obat}</td>
                  <td style={td}>{o.jenis}</td>
                  <td style={td}>{o.dosis}</td>
                  <td style={td}>{o.stok}</td>

                  {!isDokter && (
                    <td style={{ ...td, textAlign: "center" }}>
                      <div style={aksi}>
                        <button
                          onClick={() => navigate(`/obat/edit/${o.id}`)}
                          style={btnEdit}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(o.id)}
                          style={btnDelete}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  )}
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
  marginBottom: 20,
};

const card = {
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 6px 16px rgba(0,0,0,.06)",
};

const thead = {
  background: "#1f6f43",
  color: "#fff",
};

const th = {
  padding: 14,
  textAlign: "left",
};

const td = {
  padding: 14,
  borderBottom: "1px solid #eee",
};

const empty = {
  padding: 24,
  textAlign: "center",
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
};

const btnDelete = {
  background: "#dc3545",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
};
