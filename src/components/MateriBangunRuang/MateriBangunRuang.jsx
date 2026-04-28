import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/MateriBangunRuang.css";

function MateriBangunRuang() {
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector(".materi-ruang-container");
    if (!container) return; // ✅ Cegah error appendChild saat komponen belum dimount

    // Tambahkan efek bintang (sparkle)
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.animationDelay = Math.random() * 5 + "s";
      container.appendChild(sparkle);
    }

    return () => {
      // Hapus sparkle saat komponen dilepas
      const sparkles = container.querySelectorAll(".sparkle");
      sparkles.forEach((s) => s.remove());
    };
  }, []);

  return (
    <div className="materi-ruang-container">
      <h1 className="judul-ruang">🔷 Geometri Bangun Ruang</h1>

      <button className="btn-kembali" onClick={() => navigate("/kelas6")}>
        🔙 Kembali ke Halaman Kelas VI
      </button>

      <p className="deskripsi-ruang">
        Bangun ruang adalah bangun tiga dimensi yang memiliki panjang, lebar, dan tinggi.
        Setiap bangun ruang memiliki sisi, rusuk, dan titik sudut yang berbeda-beda.
        Yuk, pelajari berbagai jenis bangun ruang berikut!
      </p>

      {/* 📦 GRID KARTU BANGUN RUANG */}
      <div className="materi-ruang-grid">
        <div className="materi-ruang-card card-1" onClick={() => navigate("/bangun-ruang/kubus")}>
          <h3>🧊 Kubus</h3>
          <p>Memiliki 6 sisi persegi yang sama besar.</p>
        </div>

        <div className="materi-ruang-card card-2" onClick={() => navigate("/bangun-ruang/balok")}>
          <h3>📦 Balok</h3>
          <p>Memiliki 6 sisi persegi panjang.</p>
        </div>

        <div className="materi-ruang-card card-3" onClick={() => navigate("/bangun-ruang/prisma")}>
          <h3>🏗️ Prisma</h3>
          <p>Memiliki 2 sisi alas yang sejajar dan kongruen.</p>
        </div>

        <div className="materi-ruang-card card-4" onClick={() => navigate("/bangun-ruang/limas")}>
          <h3>⛺ Limas</h3>
          <p>Memiliki alas berbentuk segi-n dan sisi tegak berbentuk segitiga.</p>
        </div>

        <div className="materi-ruang-card card-5" onClick={() => navigate("/bangun-ruang/tabung")}>
          <h3>🧯 Tabung</h3>
          <p>Memiliki dua sisi lingkaran sejajar dan selimut berbentuk persegi panjang.</p>
        </div>

        <div className="materi-ruang-card card-6" onClick={() => navigate("/bangun-ruang/kerucut")}>
          <h3>🍦 Kerucut</h3>
          <p>Memiliki alas lingkaran dan satu titik puncak.</p>
        </div>

        <div className="materi-ruang-card card-7" onClick={() => navigate("/bangun-ruang/bola")}>
          <h3>⚽ Bola</h3>
          <p>Bangun ruang dengan semua titiknya berjarak sama dari pusat.</p>
        </div>
      </div>

      <footer className="footer-ruang">© 2026 GeoMath | Materi Bangun Ruang</footer>
    </div>
  );
}

export default MateriBangunRuang;
