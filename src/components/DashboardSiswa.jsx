import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/DashboardSiswa.css";

function DashboardSiswa() {
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector(".dashboard-container");
    for (let i = 0; i < 25; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const cards = [
    {
      title: "📘 Materi Geometri",
      desc: "Pelajari berbagai konsep geometri secara interaktif dan menyenangkan!",
      path: "/materi/geometri",
      colorClass: "card-1",
    },
    {
      title: "⚔️ Arena Bertanding",
      desc: "Uji kemampuanmu dalam kuis dan tantangan geometri!",
      path: "/arena",
      colorClass: "card-2",
    },
    {
      title: "📈 Progres Siswa",
      desc: "Lihat perkembangan belajar kamu dan capai prestasi terbaikmu!",
      path: "/progres",
      colorClass: "card-3",
    },
  ];

  return (
    <div className="dashboard-container">
      {/* ⚙️ Tombol Setting */}
      <div className="setting-menu">
        <button className="btn-setting">⚙️ Setting</button>
        <div className="dropdown-setting">
          <button onClick={() => navigate("/profil/siswa")}>👤 Profil</button>
          <button
            onClick={() => {
              localStorage.removeItem("activeUser");
              navigate("/login", { replace: true });
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      <h1 className="judul-dashboard">🎓 Dashboard Siswa</h1>
      <p className="deskripsi-dashboard">
        Selamat datang di <b>GeoMath Interactive!</b>  
        Pilih aktivitas di bawah ini dan mulai petualangan belajar geometri yang seru dan interaktif ✨
      </p>

      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`dashboard-card ${card.colorClass}`}
            onClick={() => navigate(card.path)}
          >
            <h2>{card.title}</h2>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>

      <footer className="dashboard-footer">
        © 2026 GeoMath | Belajar Visual, Seru, dan Interaktif 🌈
      </footer>
    </div>
  );
}

export default DashboardSiswa;
