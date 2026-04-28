import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Prisma.css";
import prismaImg from "/assets/prisma.svg"; // ilustrasi prisma segitiga

function Prisma() {
  const navigate = useNavigate();
  const [luasAlas, setLuasAlas] = useState("");
  const [tinggiPrisma, setTinggiPrisma] = useState("");
  const [luasPermukaan, setLuasPermukaan] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".prisma-container");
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
    if (luasAlas && tinggiPrisma) {
      setVolume((luasAlas * tinggiPrisma).toFixed(2));
    }
  };

  const hitungLuasPermukaan = () => {
    const kelilingAlas = prompt("Masukkan keliling alas (cm):");
    if (kelilingAlas && tinggiPrisma && luasAlas) {
      const total = 2 * luasAlas + kelilingAlas * tinggiPrisma;
      setLuasPermukaan(total.toFixed(2));
    }
  };

  return (
    <div className="prisma-container">
      <h1 className="judul-prisma">🏗️ Bangun Ruang Prisma</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-prisma">
        Prisma adalah bangun ruang yang memiliki dua sisi sejajar dan kongruen
        yang disebut alas dan tutup, serta sisi-sisi tegak berbentuk persegi panjang.
        Jenis prisma tergantung dari bentuk alasnya, misalnya prisma segitiga, segiempat, dll.
      </p>

      <div className="gambar-prisma">
        <img src={prismaImg} alt="Prisma" width="320" />
        <p className="label-gambar">Ilustrasi prisma segitiga dengan alas ABC dan tutup A′B′C′</p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Prisma</h2>
        <ul>
          <li>Memiliki 2 sisi sejajar dan kongruen.</li>
          <li>Memiliki sisi tegak berbentuk persegi panjang.</li>
          <li>Jumlah sisi tergantung bentuk alasnya.</li>
          <li>Rusuk tegak sama panjang dan sejajar.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Prisma</h2>
        <ul>
          <li><b>Volume:</b> Luas alas × tinggi</li>
          <li><b>Luas Permukaan:</b> 2 × luas alas + (keliling alas × tinggi)</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>
        <p><b>Hitung Volume Prisma</b></p>
        <input
          type="number"
          placeholder="Masukkan luas alas (cm²)"
          value={luasAlas}
          onChange={(e) => setLuasAlas(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi prisma (cm)"
          value={tinggiPrisma}
          onChange={(e) => setTinggiPrisma(e.target.value)}
        />
        <button onClick={hitungVolume}>Hitung Volume</button>
        {volume && <p>🔹 Volume Prisma = {volume} cm³</p>}

        <hr style={{ margin: "25px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <button onClick={hitungLuasPermukaan}>Hitung Luas Permukaan</button>
        {luasPermukaan && <p>🔹 Luas Permukaan Prisma = {luasPermukaan} cm²</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>Sebuah prisma segitiga memiliki luas alas 60 cm² dan tinggi 10 cm. Hitung volumenya!</li>
          <li>Jika prisma memiliki keliling alas 30 cm, luas alas 45 cm², dan tinggi 8 cm, berapakah luas permukaannya?</li>
          <li>Tentukan banyak sisi, rusuk, dan titik sudut prisma segiempat!</li>
        </ol>
      </div>

      <footer className="footer-prisma">© 2026 GeoMath | Materi Prisma</footer>
    </div>
  );
}

export default Prisma;
