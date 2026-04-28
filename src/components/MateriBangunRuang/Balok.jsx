import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Balok.css";
import balokImg from "/assets/balok.svg"; // ilustrasi balok

function Balok() {
  const navigate = useNavigate();
  const [p, setP] = useState("");
  const [l, setL] = useState("");
  const [t, setT] = useState("");
  const [luas, setLuas] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".balok-container");
    for (let i = 0; i < 10; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (p && l && t) {
      const luasBalok = 2 * (p * l + p * t + l * t);
      setLuas(luasBalok.toFixed(2));
    }
  };

  const hitungVolume = () => {
    if (p && l && t) {
      const volumeBalok = p * l * t;
      setVolume(volumeBalok.toFixed(2));
    }
  };

  return (
    <div className="balok-container">
      <h1 className="judul-balok">📦 Bangun Ruang Balok</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-balok">
        Balok adalah bangun ruang tiga dimensi yang memiliki 6 sisi berbentuk
        persegi panjang. Balok memiliki 8 titik sudut, 12 rusuk, dan 6 sisi.
        Setiap sisi berhadapan berbentuk dan berukuran sama. Balok banyak dijumpai
        dalam kehidupan sehari-hari, misalnya kotak sabun, lemari, dan kardus.
      </p>

      <div className="gambar-balok">
        <img src={balokImg} alt="Gambar Balok" width="300" />
        <p className="label-gambar">
          Gambar Balok dengan panjang (p), lebar (l), dan tinggi (t)
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Balok</h2>
        <ul>
          <li>Memiliki 6 sisi berbentuk persegi panjang.</li>
          <li>Memiliki 12 rusuk dan 8 titik sudut.</li>
          <li>Sisi-sisi yang berhadapan sama besar dan sejajar.</li>
          <li>Memiliki 4 diagonal ruang dan 12 diagonal sisi.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Balok</h2>
        <ul>
          <li><b>Luas Permukaan:</b> 2 × (p × l + p × t + l × t)</li>
          <li><b>Volume:</b> p × l × t</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>
        <p><b>Hitung Luas dan Volume Balok</b></p>

        <input
          type="number"
          placeholder="Masukkan panjang (p)"
          value={p}
          onChange={(e) => setP(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan lebar (l)"
          value={l}
          onChange={(e) => setL(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi (t)"
          value={t}
          onChange={(e) => setT(e.target.value)}
        />

        <button onClick={hitungLuas}>Hitung Luas Permukaan</button>
        <button onClick={hitungVolume}>Hitung Volume</button>

        {luas && <p>🔹 Luas Permukaan Balok = {luas} cm²</p>}
        {volume && <p>🔹 Volume Balok = {volume} cm³</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah balok memiliki panjang 8 cm, lebar 5 cm, dan tinggi 3 cm. 
            Hitunglah luas permukaan balok tersebut!
          </li>
          <li>
            Sebuah kotak berbentuk balok memiliki ukuran panjang 12 cm, 
            lebar 8 cm, dan tinggi 10 cm. Berapakah volume kotak tersebut?
          </li>
          <li>
            Diketahui sebuah balok memiliki luas permukaan 244 cm² dan ukuran
            panjang 7 cm serta lebar 5 cm. Hitunglah tinggi balok tersebut!
          </li>
        </ol>
      </div>

      <footer className="footer-balok">
        © 2026 GeoMath | Materi Balok
      </footer>
    </div>
  );
}

export default Balok;
