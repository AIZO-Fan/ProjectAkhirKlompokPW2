import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allow }) {
  const token = localStorage.getItem("TOKEN");
  const user = JSON.parse(localStorage.getItem("USER"));

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // 🔑 NORMALISASI ROLE
  const role = String(user.level || user.role || "").toLowerCase();

  // CEK AKSES ROLE
  if (Array.isArray(allow) && !allow.includes(role)) {
    return (
      <div
        style={{
          padding: 40,
          color: "#721c24",
          background: "#f8d7da",
          borderRadius: 8,
        }}
      >
        <h4>403 - Tidak punya akses</h4>
        <p>Role <b>{role}</b> tidak diizinkan membuka halaman ini.</p>
      </div>
    );
  }

  return children;
}
