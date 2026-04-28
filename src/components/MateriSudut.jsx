import React from "react";
import { useNavigate } from "react-router-dom";
import SudutCard from "./SudutCard";
import "../styles/MateriSudut.css";

function MateriSudut() {
  const navigate = useNavigate();

  const sudutData = [
    {
      title: "Sudut Lancip",
      symbol: "🔺",
      deskripsi: "Besarnya kurang dari 90°. Biasanya terlihat seperti ujung segitiga.",
      warna: "linear-gradient(135deg, #06d6a0, #118ab2)",
      maxAngle: 89,
    },
    {
      title: "Sudut Siku-Siku",
      symbol: "◾",
      deskripsi: "Besarnya tepat 90°. Digunakan pada sudut ruangan atau bangunan.",
      warna: "linear-gradient(135deg, #7209b7, #b5179e)",
      maxAngle: 90,
    },
    {
      title: "Sudut Tumpul",
      symbol: "🔸",
      deskripsi: "Besarnya antara 90° dan 180°. Terlihat lebih lebar dari siku-siku.",
      warna: "linear-gradient(135deg, #ff6f61, #ff9966)",
      maxAngle: 150,
    },
    {
      title: "Sudut Lurus",
      symbol: "⚪",
      deskripsi: "Besarnya tepat 180°. Terbentuk dari dua garis lurus berseberangan.",
      warna: "linear-gradient(135deg, #00b4d8, #48cae4)",
      maxAngle: 180,
    },
    {
      title: "Sudut Refleks",
      symbol: "🌀",
      deskripsi: "Besarnya antara 180° dan 360°. Biasanya terlihat seperti sudut berputar.",
      warna: "linear-gradient(135deg, #f9c80e, #f86624)",
      maxAngle: 270,
    },
    {
      title: "Sudut Penuh",
      symbol: "🔄",
      deskripsi: "Besarnya tepat 360°. Menunjukkan satu putaran penuh.",
      warna: "linear-gradient(135deg, #4cc9f0, #4895ef)",
      maxAngle: 360,
    },
  ];

  return (
    <div className="sudut-container">
      <h1 className="judul-sudut">📏 Materi Sudut Interaktif</h1>

      <button className="btn-kembali" onClick={() => navigate("/kelas5")}>
        🔙 Kembali ke Halaman Kelas V
      </button>

      <p className="deskripsi-sudut">
        Pelajari jenis-jenis sudut dan gunakan busur derajat virtual untuk mengukur besarnya.
        Geser pengatur di setiap kartu untuk melihat perubahan sudut secara real-time! 🎯
      </p>

      <div className="materi-sudut-grid">
        {sudutData.map((item, index) => (
          <SudutCard key={index} data={item} />
        ))}
      </div>

      <footer className="footer-sudut">
        © 2026 GeoMath | Sudut Interaktif 🔺
      </footer>
    </div>
  );
}

export default MateriSudut;
