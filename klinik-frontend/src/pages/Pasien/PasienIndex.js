import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function PasienIndex() {
  const [pasiens, setPasiens] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await axiosClient.get("/pasiens");
    setPasiens(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Yakin hapus pasien?")) {
      await axiosClient.delete(`/pasiens/${id}`);
      fetchData();
    }
  };

  return (
    <div>
      {/* ===== HEADER ===== */}
      <div style={header}>
        <h2 style={{ color: "#1f6f43", margin: 0 }}>Data Pasien</h2>

        <button
          type="button"
          onClick={() => navigate("/pasien/create")}
          style={btnAdd}
        >
          + Tambah
        </button>
      </div>

      {/* ===== TABLE ===== */}
      <div style={card}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={thead}>
              <th style={th}>No RM</th>
              <th style={th}>Nama</th>
              <th style={th}>NIK</th>
              <th style={th}>JK</th>
              <th style={th}>Tanggal Lahir</th>
              <th style={th}>Gol Darah</th>
              <th style={th}>Jaminan</th>
              <th style={th}>Alamat</th>
              <th style={th}>Dokter</th>
              <th style={th}>Penyakit</th>
              <th style={th}>Tgl Pemeriksaan</th>
              <th style={{ ...th, textAlign: "center" }}>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {pasiens.length === 0 ? (
              <tr>
                <td colSpan={12} style={empty}>
                  Belum ada data pasien
                </td>
              </tr>
            ) : (
              pasiens.map((p) => (
                <tr key={p.id}>
                  <td style={td}>{p.no_rm}</td>
                  <td style={td}>{p.nama}</td>
                  <td style={td}>{p.nik}</td>
                  <td style={td}>{p.jenis_kelamin}</td>
                  <td style={td}>{p.tanggal_lahir}</td>
                  <td style={td}>{p.gol_darah ?? "-"}</td>
                  <td style={td}>{p.jaminan ?? "-"}</td>
                  <td style={td}>{p.alamat}</td>
                  <td style={td}>{p.dokter?.nama_dokter ?? "-"}</td>
                  <td style={td}>{p.penyakit ?? "-"}</td>
                  <td style={td}>{p.tanggal_pemeriksaan}</td>

                  <td style={{ ...td, textAlign: "center" }}>
                    <div style={aksi}>
                      <button
                        onClick={() => navigate(`/pasien/edit/${p.id}`)}
                        style={btnEdit}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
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

/* ========== STYLE (TIDAK DIUBAH) ========== */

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
  overflow: "auto",
};

const thead = {
  background: "#1f6f43",
  color: "#fff",
};

const th = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const td = {
  padding: "14px 16px",
  borderBottom: "1px solid #eee",
  whiteSpace: "nowrap",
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
