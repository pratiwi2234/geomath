import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Kerucut.css";

function Kerucut() {
  const navigate = useNavigate();
  const [r, setR] = useState("");
  const [t, setT] = useState("");
  const [luas, setLuas] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".kerucut-container");
    if (!container) return; // ✅ Hindari error null appendChild
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (r && t) {
      const s = Math.sqrt(r * r + t * t);
      const luasTotal = Math.PI * r * (r + s);
      setLuas(luasTotal.toFixed(2));
    }
  };

  const hitungVolume = () => {
    if (r && t) {
      const volumeKerucut = (1 / 3) * Math.PI * r * r * t;
      setVolume(volumeKerucut.toFixed(2));
    }
  };

  return (
    <div className="kerucut-container">
      <h1 className="judul-kerucut">🔺 Bangun Ruang Kerucut</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-kerucut">
        Kerucut adalah bangun ruang tiga dimensi yang memiliki alas berbentuk lingkaran
        dan selimut yang melengkung menyerupai segitiga. Kerucut memiliki satu titik puncak
        dan satu alas.
      </p>

      <div className="gambar-kerucut">
        {/* ✅ Ambil dari folder public */}
        <img src={"/assets/kerucut.svg"} alt="Kerucut" width="300" />
        <p className="label-gambar">
          Gambar kerucut dengan jari-jari (r), tinggi (t), dan garis pelukis (s).
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Kerucut</h2>
        <ul>
          <li>Memiliki satu sisi alas berbentuk lingkaran.</li>
          <li>Memiliki satu titik puncak.</li>
          <li>Memiliki satu sisi lengkung sebagai selimut.</li>
          <li>Memiliki garis pelukis yang menghubungkan puncak dengan tepi alas.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Kerucut</h2>
        <ul>
          <li><b>Luas Permukaan:</b> π × r × (r + s)</li>
          <li><b>Volume:</b> (1/3) × π × r² × t</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>

        <p><b>Hitung Luas Permukaan</b></p>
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

        <p><b>Hitung Volume</b></p>
        <button onClick={hitungVolume}>Hitung Volume</button>
        {volume && <p>🔹 Volume Kerucut = {volume} cm³</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah kerucut memiliki jari-jari 7 cm dan tinggi 24 cm.
            Hitung luas permukaannya!
          </li>
          <li>
            Jika tinggi sebuah kerucut 15 cm dan jari-jarinya 4 cm,
            berapakah volumenya?
          </li>
          <li>
            Sebuah topi ulang tahun berbentuk kerucut memiliki diameter alas 14 cm
            dan tinggi 20 cm. Hitung luas selimutnya!
          </li>
        </ol>
      </div>

      <footer className="footer-kerucut">© 2026 GeoMath | Materi Kerucut</footer>
    </div>
  );
}

export default Kerucut;
