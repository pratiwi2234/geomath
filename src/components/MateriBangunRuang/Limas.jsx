import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Limas.css";
import limasImg from "/assets/limas.svg"; // ilustrasi limas segiempat

function Limas() {
  const navigate = useNavigate();
  const [luasAlas, setLuasAlas] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".limas-container");
    if (!container) return;

    for (let i = 0; i < 10; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.animationDelay = Math.random() * 5 + "s";
      container.appendChild(sparkle);
    }

    return () => {
      const sparkles = container.querySelectorAll(".sparkle");
      sparkles.forEach((s) => s.remove());
    };
  }, []);

  const hitungVolume = () => {
    if (luasAlas && tinggi) {
      setVolume(((1 / 3) * luasAlas * tinggi).toFixed(2));
    }
  };

  return (
    <div className="limas-container">
      <h1 className="judul-limas">⛺ Bangun Ruang Limas</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-limas">
        Limas adalah bangun ruang yang memiliki satu alas berbentuk segi-n dan
        sisi tegaknya berbentuk segitiga yang bertemu di satu titik puncak.
        Contohnya adalah limas segitiga, limas segiempat, dan lainnya.
      </p>

      <div className="gambar-limas">
        <img src={limasImg} alt="Limas" width="320" />
        <p className="label-gambar">Ilustrasi limas segiempat dengan alas ABCD dan puncak T</p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Limas</h2>
        <ul>
          <li>Memiliki satu alas berbentuk segi-n.</li>
          <li>Memiliki sisi tegak berbentuk segitiga.</li>
          <li>Semua sisi tegak bertemu di satu titik puncak.</li>
          <li>Jumlah sisi = n + 1.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Limas</h2>
        <ul>
          <li><b>Volume:</b> ⅓ × luas alas × tinggi</li>
          <li><b>Luas Permukaan:</b> luas alas + jumlah luas sisi tegak</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>
        <p><b>Hitung Volume Limas</b></p>
        <input
          type="number"
          placeholder="Masukkan luas alas (cm²)"
          value={luasAlas}
          onChange={(e) => setLuasAlas(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi limas (cm)"
          value={tinggi}
          onChange={(e) => setTinggi(e.target.value)}
        />
        <button onClick={hitungVolume}>Hitung Volume</button>
        {volume && <p>🔹 Volume Limas = {volume} cm³</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>Limas segiempat memiliki luas alas 64 cm² dan tinggi 9 cm. Hitung volumenya!</li>
          <li>Tentukan jumlah sisi, rusuk, dan titik sudut limas segitiga!</li>
          <li>Limas memiliki alas berbentuk persegi dengan panjang sisi 8 cm dan tinggi 12 cm. Hitung volumenya!</li>
        </ol>
      </div>

      <footer className="footer-limas">© 2026 GeoMath | Materi Limas</footer>
    </div>
  );
}

export default Limas;
