import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Kelas6.css";

function Kelas6() {
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector(".materi-utama-container");

    if (container) {
      for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        sparkle.style.animationDelay = Math.random() * 5 + "s";
        container.appendChild(sparkle);
      }
    }
  }, []);

  return (
    <div className="materi-utama-container">

      <h1 className="judul-materi">📗 Materi Geometri Kelas VI</h1>

      <button
        className="btn-kembali"
        onClick={() => navigate("/materi/geometri")}
      >
        🔙 Kembali ke Materi Geometri
      </button>

      <p className="deskripsi-materi">
        Pilih materi geometri kelas VI yang ingin dipelajari.
      </p>

      <div className="materi-grid">

        {/* Bangun Ruang */}
        <div
          className="materi-card card-3"
          onClick={() => navigate("/bangun-ruang")}
        >
          <h3>🧊</h3>
          <p>Geometri Bangun Ruang</p>
        </div>

      </div>

      <footer className="footer-materi">
        © 2026 GeoMath | Materi Kelas VI
      </footer>

    </div>
  );
}

export default Kelas6;