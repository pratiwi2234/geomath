import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Bola.css";
import bolaImg from "/assets/bola.svg"; // gunakan gambar bola.svg

function Bola() {
  const navigate = useNavigate();
  const [r, setR] = useState("");
  const [luas, setLuas] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".bola-container");
    if (container) {
      for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.left = Math.random() * 100 + "%";
        container.appendChild(sparkle);
      }
    }
  }, []);

  const hitungLuas = () => {
    if (r) {
      const luasBola = 4 * Math.PI * r * r;
      setLuas(luasBola.toFixed(2));
    }
  };

  const hitungVolume = () => {
    if (r) {
      const volumeBola = (4 / 3) * Math.PI * Math.pow(r, 3);
      setVolume(volumeBola.toFixed(2));
    }
  };

  return (
    <div className="bola-container">
      <h1 className="judul-bola">⚽ Bangun Ruang Bola</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-bola">
        Bola adalah bangun ruang tiga dimensi yang dibatasi oleh sebuah sisi lengkung. 
        Semua titik pada permukaan bola memiliki jarak yang sama terhadap titik pusatnya.
        Contoh benda berbentuk bola adalah bola sepak, bola basket, dan bola lampu.
      </p>

      <div className="gambar-bola">
        <img src={bolaImg} alt="Bola" width="300" />
        <p className="label-gambar">Gambar Bola dengan jari-jari (r) dan diameter (d).</p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Bola</h2>
        <ul>
          <li>Memiliki satu sisi lengkung tertutup.</li>
          <li>Tidak memiliki titik sudut.</li>
          <li>Tidak memiliki rusuk.</li>
          <li>Memiliki jari-jari dan diameter.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Bola</h2>
        <ul>
          <li><b>Luas Permukaan:</b> 4 × π × r²</li>
          <li><b>Volume:</b> ⅘ × π × r³</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>

        <p><b>Hitung Luas Permukaan Bola</b></p>
        <input type="number" placeholder="Masukkan jari-jari (r)" value={r} onChange={(e) => setR(e.target.value)} />
        <button onClick={hitungLuas}>Hitung Luas</button>
        {luas && <p>🔹 Luas Permukaan = {luas} cm²</p>}

        <hr style={{ margin: "30px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <p><b>Hitung Volume Bola</b></p>
        <button onClick={hitungVolume}>Hitung Volume</button>
        {volume && <p>🔹 Volume Bola = {volume} cm³</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan</h2>
        <ol>
          <li>Bola memiliki jari-jari 7 cm. Hitung luas permukaan bola!</li>
          <li>Bola basket memiliki jari-jari 12 cm. Hitung volumenya!</li>
          <li>Sebuah bola dengan diameter 20 cm. Hitung luas dan volumenya!</li>
        </ol>
      </div>

      <footer className="footer-bola">© 2026 GeoMath | Materi Bola</footer>
    </div>
  );
}

export default Bola;
