import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function ObatForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const user = JSON.parse(localStorage.getItem("USER"));
  const level = user?.level; // ✅ FIX

  useEffect(() => {
    if (level !== "petugas") {
      navigate("/obat", { replace: true });
    }
  }, [level, navigate]);

  const [form, setForm] = useState({
    nama_obat: "",
    jenis: "",
    dosis: "",
    stok: "",
  });

  useEffect(() => {
    if (isEdit) {
      axiosClient.get(`/obats/${id}`).then((res) => {
        setForm(res.data);
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await axiosClient.put(`/obats/${id}`, form);
      } else {
        await axiosClient.post("/obats", form);
      }
      navigate("/obat");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data obat");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ color: "#1f6f43", marginBottom: 20 }}>
          {isEdit ? "Edit Obat" : "Tambah Obat"}
        </h2>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input name="nama_obat" placeholder="Nama Obat" value={form.nama_obat} onChange={handleChange} required style={input} />
          <input name="jenis" placeholder="Jenis" value={form.jenis} onChange={handleChange} required style={input} />
          <input name="dosis" placeholder="Dosis" value={form.dosis} onChange={handleChange} required style={input} />
          <input name="stok" type="number" placeholder="Stok" value={form.stok} onChange={handleChange} required style={input} />

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" style={btnGreen}>Simpan</button>
            <button type="button" onClick={() => navigate("/obat")} style={btnCancel}>Batal</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== STYLE ===== */

const container = {
  display: "flex",
  justifyContent: "center",
  padding: 32,
};

const card = {
  width: "100%",
  maxWidth: 600,
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 4px 12px rgba(0,0,0,.05)",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 14,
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
