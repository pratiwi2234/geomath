import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Tabung.css";
import tabungImg from "/assets/tabung.svg"; // pastikan file ini ada di folder /assets

function Tabung() {
  const navigate = useNavigate();
  const [r, setR] = useState("");
  const [t, setT] = useState("");
  const [luas, setLuas] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".tabung-container");
    if (!container) return;

    // Efek sparkle
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  // 🔹 Hitung luas permukaan tabung
  const hitungLuas = () => {
    if (r && t) {
      const luasTotal = 2 * Math.PI * r * (r + t);
      setLuas(luasTotal.toFixed(2));
    }
  };

  // 🔹 Hitung volume tabung
  const hitungVolume = () => {
    if (r && t) {
      const vol = Math.PI * r * r * t;
      setVolume(vol.toFixed(2));
    }
  };

  return (
    <div className="tabung-container">
      <h1 className="judul-tabung">🧱 Bangun Ruang Tabung</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-tabung">
        <b>Tabung</b> adalah bangun ruang tiga dimensi yang memiliki dua sisi
        berbentuk lingkaran yang sejajar dan kongruen serta satu sisi lengkung
        yang menghubungkan kedua lingkaran tersebut. Contoh benda berbentuk
        tabung adalah kaleng minuman, pipa, dan drum air.
      </p>

      <div className="gambar-tabung">
        <img src={tabungImg} alt="Tabung" width="280" />
        <p className="label-gambar">
          Gambar Tabung dengan jari-jari (r), tinggi (t), dan diameter (d).
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Tabung</h2>
        <ul>
          <li>Memiliki 3 sisi (2 sisi lingkaran dan 1 sisi selimut).</li>
          <li>Tidak memiliki titik sudut.</li>
          <li>Memiliki 2 rusuk melengkung yang sejajar.</li>
          <li>Jarak antara kedua lingkaran disebut tinggi tabung.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Tabung</h2>
        <ul>
          <li><b>Luas Permukaan:</b> 2 × π × r × (r + t)</li>
          <li><b>Volume:</b> π × r² × t</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>

        <p><b>Hitung Luas Permukaan Tabung</b></p>
        <input
          type="number"
          placeholder="Masukkan jari-jari (r)"
          value={r}
          onChange={(e) => setR(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi (t)"
          value={t}
          onChange={(e) => setT(e.target.value)}
        />
        <button onClick={hitungLuas}>Hitung Luas</button>
        {luas && <p>🔹 Luas Permukaan = {luas} cm²</p>}

        <hr style={{ margin: "30px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <p><b>Hitung Volume Tabung</b></p>
        <input
          type="number"
          placeholder="Masukkan jari-jari (r)"
          value={r}
          onChange={(e) => setR(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi (t)"
          value={t}
          onChange={(e) => setT(e.target.value)}
        />
        <button onClick={hitungVolume}>Hitung Volume</button>
        {volume && <p>🔹 Volume Tabung = {volume} cm³</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah tabung memiliki jari-jari alas 7 cm dan tinggi 10 cm.
            Hitunglah luas permukaan tabung tersebut! (Gunakan π = 22/7)
          </li>
          <li>
            Sebuah kaleng susu berbentuk tabung memiliki diameter 14 cm dan tinggi 20 cm.
            Tentukan volume kaleng tersebut!
          </li>
          <li>
            Sebuah pipa berbentuk tabung memiliki jari-jari 5 cm dan tinggi 40 cm.
            Hitunglah luas selimut pipa tersebut!
          </li>
        </ol>
      </div>

      <footer className="footer-tabung">
        © 2026 GeoMath | Materi Tabung
      </footer>
    </div>
  );
}

export default Tabung;
