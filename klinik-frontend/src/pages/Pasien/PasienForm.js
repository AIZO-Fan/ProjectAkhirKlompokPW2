import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function PasienForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [dokters, setDokters] = useState([]);

  const [form, setForm] = useState({
    no_rm: "",
    nama: "",
    nik: "",
    tanggal_lahir: "",
    jenis_kelamin: "L",
    dokter_id: "",
    penyakit: "",
    tanggal_pemeriksaan: "",
    gol_darah: "",
    jaminan: "",
    alamat: "",
  });

  /* ===== FETCH DATA ===== */
  useEffect(() => {
    // fetch dokter
    axiosClient.get("/dokters").then((res) => {
      setDokters(res.data);
    });

    // fetch pasien (edit)
    if (isEdit) {
      axiosClient.get(`/pasiens/${id}`).then((res) => {
        const p = res.data;
        setForm({
          no_rm: p.no_rm ?? "",
          nama: p.nama ?? "",
          nik: p.nik ?? "",
          tanggal_lahir: p.tanggal_lahir ?? "",
          jenis_kelamin: p.jenis_kelamin ?? "L",
          dokter_id: p.dokter_id ?? "",
          penyakit: p.penyakit ?? "",
          tanggal_pemeriksaan: p.tanggal_pemeriksaan ?? "",
          gol_darah: p.gol_darah ?? "",
          jaminan: p.jaminan ?? "",
          alamat: p.alamat ?? "",
        });
      });
    }
  }, [id, isEdit]);

  /* ===== HANDLE CHANGE ===== */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* ===== SUBMIT ===== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await axiosClient.put(`/pasiens/${id}`, form);
      } else {
        await axiosClient.post("/pasiens", form);
      }
      navigate("/pasien");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Gagal menyimpan data pasien");
    }
  };

  return (
    <div style={{ marginLeft: 260, padding: 32, maxWidth: 600 }}>
      <h2 style={{ color: "#1f6f43", marginBottom: 24 }}>
        {isEdit ? "Edit Pasien" : "Tambah Pasien"}
      </h2>

      <div style={card}>
        <form onSubmit={handleSubmit} style={formStyle}>
          <label style={label}>No Rekam Medis</label>
          <input
            name="no_rm"
            value={form.no_rm}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>Nama Pasien</label>
          <input
            name="nama"
            value={form.nama}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>NIK</label>
          <input
            name="nik"
            maxLength={16}
            value={form.nik}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>Tanggal Lahir</label>
          <input
            type="date"
            name="tanggal_lahir"
            value={form.tanggal_lahir}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>Jenis Kelamin</label>
          <select
            name="jenis_kelamin"
            value={form.jenis_kelamin}
            onChange={handleChange}
            style={input}
          >
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>

          <label style={label}>Dokter</label>
          <select
            name="dokter_id"
            value={form.dokter_id}
            onChange={handleChange}
            required
            style={input}
          >
            <option value="">-- Pilih Dokter --</option>
            {dokters.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nama_dokter}
              </option>
            ))}
          </select>

          <label style={label}>Tanggal Pemeriksaan</label>
          <input
            type="date"
            name="tanggal_pemeriksaan"
            value={form.tanggal_pemeriksaan}
            onChange={handleChange}
            required
            style={input}
          />

          <label style={label}>Penyakit</label>
          <input
            name="penyakit"
            value={form.penyakit}
            onChange={handleChange}
            style={input}
          />

          <label style={label}>Golongan Darah</label>
          <select
            name="gol_darah"
            value={form.gol_darah}
            onChange={handleChange}
            style={input}
          >
            <option value="">-</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="AB">AB</option>
            <option value="O">O</option>
          </select>

          <label style={label}>Jaminan</label>
          <select
            name="jaminan"
            value={form.jaminan}
            onChange={handleChange}
            style={input}
          >
            <option value="">-</option>
            <option value="UMUM">UMUM</option>
            <option value="BPJS">BPJS</option>
            <option value="ASURANSI">ASURANSI</option>
          </select>

          <label style={label}>Alamat</label>
          <textarea
            name="alamat"
            value={form.alamat}
            onChange={handleChange}
            required
            style={input}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" style={btnGreen}>Simpan</button>
            <button type="button" onClick={() => navigate("/pasien")} style={btnCancel}>Batal</button>
          </div>
        </form>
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
  cursor: "pointer",
};

const btnCancel = {
  background: "#6c757d",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: 8,
  cursor: "pointer",
};

const label = {
  fontSize: 14,
  fontWeight: 600,
  color: "#333",
};
