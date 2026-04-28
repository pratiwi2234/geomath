import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/DashboardGuru.css";

function DashboardGuru() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const container = document.querySelector(".dashboard-container");

    // ✨ Sparkle background (AMAN dari duplicate)
    if (container && container.children.length < 50) {
      for (let i = 0; i < 25; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.left = Math.random() * 100 + "%";
        container.appendChild(sparkle);
      }
    }

    loadLeaderboard();

    // 🔄 auto update realtime (jika siswa selesai kuis)
    window.addEventListener("storage", loadLeaderboard);

    return () => {
      window.removeEventListener("storage", loadLeaderboard);
    };
  }, []);

  // 📊 ambil & urutkan leaderboard
  const loadLeaderboard = () => {
    const data = JSON.parse(localStorage.getItem("leaderboard")) || [];

    const sorted = data.sort((a, b) => b.nilai - a.nilai);

    setLeaderboard(sorted);
  };

  const cards = [
    {
      title: "📘 Kelola Materi Geometri",
      desc: "Tambah & atur materi pembelajaran",
      path: "/kelola-materi",
      colorClass: "card-1",
    },
    {
      title: "⚔️ Kelola Arena & Kuis",
      desc: "Buat soal kuis interaktif",
      path: "/kelola-arena",
      colorClass: "card-2",
    },
    {
      title: "📊 Lihat Leaderboard",
      desc: "Ranking siswa dari hasil kuis",
      path: "/leaderboard",
      colorClass: "card-3",
    },
  ];

  return (
    <div className="dashboard-container">

      {/* ⚙️ SETTING */}
      <div className="setting-menu">
        <button className="btn-setting">⚙️ Setting</button>

        <div className="dropdown-setting">
          <button onClick={() => navigate("/profil-guru")}>
            👤 Profil ({user?.username})
          </button>

          <button
            onClick={() => {
              logout();
              navigate("/", { replace: true });
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* JUDUL */}
      <h1 className="judul-dashboard">🎓 Dashboard Guru</h1>

      <p className="deskripsi-dashboard">
        Selamat datang <b>{user?.username}</b> di <b>GeoMath Interactive!</b><br />
        Kelola pembelajaran geometri dengan sistem interaktif & modern ✨
      </p>

      {/* MENU */}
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

      {/* 📊 LEADERBOARD */}
      <h2 style={{ marginTop: "60px" }}>🏆 Ranking Siswa</h2>

      {leaderboard.length === 0 ? (
        <p style={{ marginTop: "20px" }}>
          Belum ada data nilai siswa
        </p>
      ) : (
        <div className="leaderboard-wrapper">

          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Nilai</th>
                <th>Tanggal</th>
              </tr>
            </thead>

            <tbody>
              {leaderboard.map((item, index) => (
                <tr key={index}>
                  <td>#{index + 1}</td>
                  <td>{item.nama}</td>
                  <td>{item.kategori}</td>
                  <td>{item.nilai}</td>
                  <td>{item.tanggal}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

      <footer className="dashboard-footer">
        © 2026 GeoMath | Sistem Pembelajaran Geometri 📐
      </footer>
    </div>
  );
}

export default DashboardGuru;