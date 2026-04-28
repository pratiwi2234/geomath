import React from "react";
import { Link } from "react-router-dom";

function IndexBangunDatar() {
  const bangunList = [
    { nama: "Persegi", path: "/materi/bangun-datar/persegi", emoji: "🟦" },
    { nama: "Persegi Panjang", path: "/materi/bangun-datar/persegi-panjang", emoji: "🟩" },
    { nama: "Segitiga", path: "/materi/bangun-datar/segitiga", emoji: "🔺" },
    { nama: "Trapesium", path: "/materi/bangun-datar/trapesium", emoji: "🔻" },
    { nama: "Lingkaran", path: "/materi/bangun-datar/lingkaran", emoji: "⚪" },
    { nama: "Jajar Genjang", path: "/materi/bangun-datar/jajar-genjang", emoji: "⧫" },
    { nama: "Layang-Layang", path: "/materi/bangun-datar/layang-layang", emoji: "🔶" },
    { nama: "Belah Ketupat", path: "/materi/bangun-datar/belah-ketupat", emoji: "🔷" },
    { nama: "Segilima", path: "/materi/bangun-datar/segilima", emoji: "⬟" },
  ];

  return (
    <div style={{ padding: "40px", textAlign: "center", fontFamily: "Poppins, sans-serif" }}>
      <h1 style={{ color: "#1E90FF" }}>📏 Pilih Bangun Datar</h1>
      <p>Klik salah satu bangun di bawah untuk mempelajari lebih dalam!</p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        {bangunList.map((b) => (
          <Link
            key={b.path}
            to={b.path}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              textDecoration: "none",
              color: "#333",
              fontWeight: "bold",
            }}
          >
            <div style={{ fontSize: "30px" }}>{b.emoji}</div>
            {b.nama}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default IndexBangunDatar;
