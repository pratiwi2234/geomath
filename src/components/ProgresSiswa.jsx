import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/ProgresSiswa.css";

function ProgresSiswa() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [progres, setProgres] = useState({});

  useEffect(() => {
    if (!user) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find((u) => u.email === user.email);

    if (currentUser && currentUser.progres) {
      setProgres(currentUser.progres);
    } else {
      setProgres({});
    }
  }, [user]);

  if (!user) {
    return (
      <div className="berlatih-container">
        <h2>Data tidak ditemukan</h2>
        <p>Silakan login ulang.</p>
      </div>
    );
  }

  const jumlahMateri = Object.keys(progres).length;

  const rataRata =
    jumlahMateri > 0
      ? Object.values(progres).reduce((acc, cur) => acc + cur.nilai, 0) /
        jumlahMateri
      : 0;

  const getLevel = (nilai) => {
    if (nilai >= 85) return { label: "Gold 🥇", className: "gold" };
    if (nilai >= 70) return { label: "Silver 🥈", className: "silver" };
    return { label: "Bronze 🥉", className: "bronze" };
  };

  const level = getLevel(rataRata);

  return (
    <div className="berlatih-container">
      <h1>📊 Progres Belajar Saya</h1>

      {/* CARD RATA-RATA */}
      <div className="soal-card rata-card">
        <h3>Rata-rata Nilai</h3>
        <p style={{ fontSize: "1.8rem", fontWeight: "bold" }}>
          {rataRata.toFixed(1)}
        </p>

        <div className={`badge-level ${level.className}`}>
          {level.label}
        </div>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ "--progress": `${rataRata}%` }}
          ></div>
        </div>
      </div>

      {/* DETAIL MATERI */}
      {jumlahMateri === 0 && (
        <p style={{ marginTop: "20px" }}>Belum ada progres latihan.</p>
      )}

      {Object.entries(progres).map(([materi, data], index) => (
        <div key={index} className="soal-card">
          <h3>{materi.replace(/_/g, " ").toUpperCase()}</h3>
          <p>Total Soal: {data.total}</p>
          <p>Jawaban Benar: {data.benar}</p>
          <p>Nilai: {data.nilai}</p>
          <p>Tanggal: {data.tanggal}</p>

          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ "--progress": `${data.nilai}%` }}
            ></div>
          </div>
        </div>
      ))}

      <button
        className="btn-kembali"
        onClick={() => navigate("/dashboard/siswa")}
      >
        ⬅️ Kembali ke Dashboard
      </button>
    </div>
  );
}

export default ProgresSiswa;