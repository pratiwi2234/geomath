import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Hapus semua data user dari localStorage
    localStorage.removeItem("currentUser");

    // Redirect langsung tanpa delay
    navigate("/login", { replace: true });
  }, [navigate]);

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">👋 Sedang keluar dari GeoMath...</h1>
        <p>Terima kasih telah belajar hari ini. Sampai jumpa lagi! ✨</p>
      </div>

      <footer className="login-credit">
        © 2026 GeoMath | Belajar Visual, Seru, dan Interaktif 🌈
      </footer>
    </div>
  );
}

export default Logout;
