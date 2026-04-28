import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/MateriBangunDatar.css";

function MateriBangunDatar() {
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector(".materi-bangun-container");
    for (let i = 0; i < 20; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  return (
    <div className="materi-bangun-container">
      <h1 className="judul-bangun">📐 Geometri Bangun Datar</h1>

      <button className="btn-kembali" onClick={() => navigate("/kelas5")}>
        🔙 Kembali ke Halaman Kelas V
      </button>

      <p className="deskripsi-bangun">
        Bangun datar adalah bentuk dua dimensi yang memiliki panjang dan lebar.
        Dalam matematika, memahami sifat-sifat dan rumus bangun datar membantu
        siswa mengenal konsep luas, keliling, dan hubungan antar bentuk.
      </p>

      <div className="materi-bangun-grid">
        <div className="materi-bangun-card card-1" onClick={() => navigate("/bangun-datar/persegi")}>
          <h3>⬜ Persegi</h3>
          <p>Empat sisi sama panjang dan empat sudut siku-siku.</p>
        </div>

        <div className="materi-bangun-card card-2" onClick={() => navigate("/bangun-datar/persegi-panjang")}>
          <h3>▭ Persegi Panjang</h3>
          <p>Dua pasang sisi sejajar dan empat sudut siku-siku.</p>
        </div>

        <div className="materi-bangun-card card-3" onClick={() => navigate("/bangun-datar/segitiga")}>
          <h3>🔺 Segitiga</h3>
          <p>Tiga sisi dan tiga sudut, bentuk paling dasar dalam geometri.</p>
        </div>

        <div className="materi-bangun-card card-4" onClick={() => navigate("/bangun-datar/trapesium")}>
          <h3>🔶 Trapesium</h3>
          <p>Satu pasang sisi sejajar, bentuk unik dan bervariasi.</p>
        </div>

        <div className="materi-bangun-card card-5" onClick={() => navigate("/bangun-datar/layang-layang")}>
          <h3>🪁 Layang-layang</h3>
          <p>Dua pasang sisi berdekatan sama panjang dan diagonal tegak lurus.</p>
        </div>

        <div className="materi-bangun-card card-6" onClick={() => navigate("/bangun-datar/belah-ketupat")}>
          <h3>🔷 Belah Ketupat</h3>
          <p>Empat sisi sama panjang dan diagonal saling tegak lurus.</p>
        </div>

        <div className="materi-bangun-card card-7" onClick={() => navigate("/bangun-datar/jajar-genjang")}>
          <h3>⧫ Jajar Genjang</h3>
          <p>Dua pasang sisi sejajar dan sudut berhadapan sama besar.</p>
        </div>

        <div className="materi-bangun-card card-8" onClick={() => navigate("/bangun-datar/lingkaran")}>
          <h3>⚪ Lingkaran</h3>
          <p>Sisi melengkung tanpa sudut, semua titiknya berjarak sama dari pusat.</p>
        </div>

        <div className="materi-bangun-card card-9" onClick={() => navigate("/bangun-datar/segilima")}>
          <h3>⬠ Segi Lima</h3>
          <p>Bentuk dengan lima sisi atau lebih, melatih pemahaman pola geometri.</p>
        </div>
      </div>

      <footer className="footer-bangun">
        © 2026 GeoMath | Materi Geometri Bangun Datar
      </footer>
    </div>
  );
}

export default MateriBangunDatar;
