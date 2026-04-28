import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/SegiLima.css";

function SegiLima() {
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector(".segilima-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  return (
    <div className="segilima-container">
      <h1 className="judul-segilima">🔷 Bangun Datar Segi Lima</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-segilima">
        Segi lima adalah bangun datar yang memiliki lima sisi dan lima sudut.
        Setiap sisi memiliki panjang yang bisa sama atau berbeda, tergantung
        jenis segi lima tersebut. Jika semua sisi dan sudutnya sama, disebut
        segi lima beraturan.
      </p>

      <div className="gambar-segilima">
        <svg width="240" height="240" viewBox="0 0 200 200">
          <polygon
            points="100,20 180,80 150,170 50,170 20,80"
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
        <p className="label-gambar">Gambar segi lima beraturan</p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Segi Lima</h2>
        <ul>
          <li>Memiliki 5 sisi dan 5 sudut.</li>
          <li>Jumlah sudut dalam adalah 540°.</li>
          <li>Bisa beraturan (semua sisi dan sudut sama) atau tidak beraturan.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Segi Lima Beraturan</h2>
        <ul>
          <li><b>Luas:</b> ¼ × √(5(5 + 2√5)) × s²</li>
          <li><b>Keliling:</b> 5 × s</li>
        </ul>
      </div>

      <footer className="footer-segilima">
        © 2026 GeoMath | Materi Segi Lima
      </footer>
    </div>
  );
}

export default SegiLima;
