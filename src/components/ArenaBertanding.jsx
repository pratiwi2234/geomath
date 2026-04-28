import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ArenaBertanding.css";

function ArenaBertanding() {
  const navigate = useNavigate();

  const [kuisGuru, setKuisGuru] = useState([]);
  const [filterKelas, setFilterKelas] = useState("semua");

  useEffect(() => {
    const container = document.querySelector(".arena-container");

    // ✨ Sparkle (aman)
    if (container) {
      for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.left = Math.random() * 100 + "%";
        container.appendChild(sparkle);
      }
    }

    // 🔥 SAMAKAN dengan KelolaArena.jsx
    const data =
      JSON.parse(localStorage.getItem("kuisGuru")) || [];

    setKuisGuru(data);

  }, []);

  // 🎯 FILTER KELAS
  const kuisFiltered =
    filterKelas === "semua"
      ? kuisGuru
      : kuisGuru.filter(k => k.kelas === filterKelas);

  const cards = [
    { title: "🎯 Berlatih Sudut", path: "/arena/sudut", color: "card-1" },
    { title: "📐 Berlatih Bangun Datar", path: "/arena/bangun-datar", color: "card-2" },
    { title: "📦 Berlatih Bangun Ruang", path: "/arena/bangun-ruang", color: "card-3" },
    { title: "🏫 Geometri Kelas 5", path: "/arena/kelas5", color: "card-4" },
    { title: "🎓 Geometri Kelas 6", path: "/arena/kelas6", color: "card-5" }
  ];

  return (
    <div className="arena-container">

      <h1 className="judul-arena">⚔️ Arena Bertanding GeoMath</h1>

      <button
        className="btn-kembali"
        onClick={() => navigate("/dashboard/siswa")}
      >
        🔙 Kembali ke Dashboard
      </button>

      <p className="deskripsi-arena">
        Pilih arena untuk menguji kemampuan geometri kamu!
      </p>

      {/* 🔹 5 KARTU UTAMA */}
      <div className="arena-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`arena-card ${card.color}`}
            onClick={() => navigate(card.path)}
          >
            <h3>{card.title}</h3>
          </div>
        ))}
      </div>

      {/* 🔹 FILTER KELAS */}
      {kuisGuru.length > 0 && (
        <div className="filter-kelas">
          <button onClick={() => setFilterKelas("semua")}>
            Semua
          </button>
          <button onClick={() => setFilterKelas("5")}>
            Kelas 5
          </button>
          <button onClick={() => setFilterKelas("6")}>
            Kelas 6
          </button>
        </div>
      )}

      {/* 🔹 KUIS DARI GURU */}
      {kuisFiltered.length > 0 && (
        <div className="kuis-guru-section">

          <h2 style={{ marginTop: "50px" }}>
            🧠 Kuis dari Guru
          </h2>

          <div className="arena-grid">
            {kuisFiltered.map((kuis, index) => (
              <div
                key={index}
                className="arena-card card-6"
                onClick={() =>
                  navigate("/arena/kuis", {
                    state: { kuis }
                  })
                }
              >
                <h3>📝 {kuis.judul}</h3>
                <p>Kelas {kuis.kelas}</p>
                <p>{kuis.soal?.length || 0} Soal</p>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ❗ jika belum ada kuis */}
      {kuisGuru.length === 0 && (
        <p style={{ marginTop: "40px" }}>
          Belum ada kuis dari guru
        </p>
      )}

      <footer className="footer-arena">
        © 2026 GeoMath | Arena Bertanding Interaktif ✨
      </footer>

    </div>
  );
}

export default ArenaBertanding;