import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";

// Dokter
import DokterIndex from "./pages/Dokter/DokterIndex";
import DokterForm from "./pages/Dokter/DokterForm";

// Pasien
import PasienIndex from "./pages/Pasien/PasienIndex";
import PasienForm from "./pages/Pasien/PasienForm";

// Obat
import ObatIndex from "./pages/Obat/ObatIndex";
import ObatForm from "./pages/Obat/ObatForm";

// Auth
import Login from "./pages/Login";
import Register from "./pages/Register";

/* ================= ROLE GUARD ================= */
function RoleGuard({ allow, children }) {
  const user = JSON.parse(localStorage.getItem("USER"));
  const role = String(user?.level || "").toLowerCase();

  if (!allow.includes(role)) {
    return (
      <div style={{ padding: 40 }}>
        <h3>403 - Tidak punya akses</h3>
        <p>Role <b>{role}</b> tidak diizinkan.</p>
      </div>
    );
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= PROTECTED APP ================= */}
        <Route
          element={
            <ProtectedRoute>
              <div style={{ display: "flex" }}>
                <Navbar />
                <main
                  style={{
                    marginLeft: 260,
                    padding: 32,
                    minHeight: "100vh",
                    width: "100%",
                    backgroundColor: "#f7f9f8",
                  }}
                >
                  <Outlet />
                </main>
              </div>
            </ProtectedRoute>
          }
        >
          {/* HOME */}
          <Route index element={<Home />} />

          {/* DOKTER (PETUGAS) */}
          <Route
            path="dokter"
            element={
              <RoleGuard allow={["petugas"]}>
                <DokterIndex />
              </RoleGuard>
            }
          />
          <Route
            path="dokter/create"
            element={
              <RoleGuard allow={["petugas"]}>
                <DokterForm />
              </RoleGuard>
            }
          />
          <Route
            path="dokter/edit/:id"
            element={
              <RoleGuard allow={["petugas"]}>
                <DokterForm />
              </RoleGuard>
            }
          />

          {/* PASIEN (PETUGAS + DOKTER) */}
          <Route
            path="pasien"
            element={
              <RoleGuard allow={["petugas", "dokter"]}>
                <PasienIndex />
              </RoleGuard>
            }
          />
          <Route
            path="pasien/create"
            element={
              <RoleGuard allow={["petugas", "dokter"]}>
                <PasienForm />
              </RoleGuard>
            }
          />
          <Route
            path="pasien/edit/:id"
            element={
              <RoleGuard allow={["petugas", "dokter"]}>
                <PasienForm />
              </RoleGuard>
            }
          />

          {/* OBAT */}
          <Route
            path="obat"
            element={
              <RoleGuard allow={["petugas", "dokter"]}>
                <ObatIndex />
              </RoleGuard>
            }
          />
          <Route
            path="obat/create"
            element={
              <RoleGuard allow={["petugas"]}>
                <ObatForm />
              </RoleGuard>
            }
          />
          <Route
            path="obat/edit/:id"
            element={
              <RoleGuard allow={["petugas"]}>
                <ObatForm />
              </RoleGuard>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
