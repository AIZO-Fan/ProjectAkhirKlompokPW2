import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function DokterForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    nama_dokter: "",
    spesialis: "",
    no_telp: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    // ❌ HANYA CEK LOGIN
    if (!token) {
      navigate("/login");
      return;
    }

    // 🔹 Ambil data saat edit
    if (isEdit) {
      axiosClient
        .get(`/dokters/${id}`)
        .then((res) => setForm(res.data))
        .catch(() => {
          alert("Gagal mengambil data dokter");
          navigate("/dokter");
        });
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await axiosClient.put(`/dokters/${id}`, form);
      } else {
        await axiosClient.post("/dokters", form);
      }

      navigate("/dokter");
    } catch (err) {
      console.error(err);

      if (err.response?.status === 403) {
        alert("Anda tidak punya akses");
      } else {
        alert("Gagal menyimpan data dokter");
      }
    }
  };

return (
  <div style={page}>
    <div style={container}>
      <h2 style={{ color: "#1f6f43", marginBottom: 24 }}>
        {isEdit ? "Edit Dokter" : "Tambah Dokter"}
      </h2>

      <div style={card}>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
        >
          <label style={label}>Nama Dokter</label>
          <input
            name="nama_dokter"
            value={form.nama_dokter}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>Spesialis</label>
          <input
            name="spesialis"
            value={form.spesialis}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>No Telepon</label>
          <input
            name="no_telp"
            value={form.no_telp}
            onChange={handleChange}
            required
            style={input}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" style={btnGreen}>
              Simpan
            </button>
            <button
              type="button"
              onClick={() => navigate("/dokter")}
              style={btnCancel}
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
);

}

/* ===== STYLE ===== */

const card = {
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 4px 12px rgba(0,0,0,.05)",
};

const input = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ddd",
};

const btnGreen = {
  background: "#1f6f43",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: 8,
};

const btnCancel = {
  background: "#6c757d",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: 8,
};

const label = {
  fontSize: 14,
  fontWeight: 600,
  color: "#333",
};

const page = {
  minHeight: "calc(100vh - 64px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  paddingTop: 40,
};

const container = {
  width: "100%",
  maxWidth: 600,
};
