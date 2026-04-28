import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Persegi.css";

function Persegi() {
  const [sisi, setSisi] = useState("");
  const [luas, setLuas] = useState(null);
  const [keliling, setKeliling] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0); // ✅ agar halaman langsung tampil dari atas
  }, []);

  const hitung = () => {
    const s = parseFloat(sisi);
    if (!isNaN(s)) {
      setLuas(s * s);
      setKeliling(4 * s);
    }
  };

  return (
    <div className="persegi-container">
      <h1 className="judul-persegi">⬜ Bangun Datar: Persegi</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-persegi">
        Persegi adalah bangun datar dua dimensi yang memiliki empat sisi sama panjang
        dan empat sudut siku-siku. Bangun ini termasuk dalam kelompok segi empat beraturan
        dan merupakan salah satu bentuk paling dasar dalam geometri.
      </p>

      {/* ✅ Gambar persegi dengan label huruf dan anak panah */}
      <div className="gambar-persegi">
        <svg width="240" height="240" viewBox="0 0 200 200">
          <rect x="50" y="50" width="100" height="100" fill="none" stroke="white" strokeWidth="2" />
          <text x="45" y="45" fill="white" fontSize="14">A</text>
          <text x="155" y="45" fill="white" fontSize="14">B</text>
          <text x="155" y="170" fill="white" fontSize="14">C</text>
          <text x="45" y="170" fill="white" fontSize="14">D</text>

          {/* Anak panah sisi bawah */}
          <line x1="60" y1="170" x2="140" y2="170" stroke="white" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <text x="90" y="185" fill="white" fontSize="12">Sisi</text>

          {/* Panah titik sudut */}
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="white" />
            </marker>
          </defs>
        </svg>
        <p className="label-gambar">Gambar Persegi ABCD</p>
      </div>

      {/* ✅ Ciri-ciri */}
      <div className="box-section box-ciri">
        <h2>◇ Ciri-ciri Persegi</h2>
        <ul>
          <li>Memiliki empat sisi yang sama panjang.</li>
          <li>Memiliki empat sudut siku-siku (90°).</li>
          <li>Memiliki dua diagonal sama panjang dan saling tegak lurus.</li>
          <li>Setiap diagonal membagi persegi menjadi dua segitiga sama kaki.</li>
          <li>Memiliki empat sumbu simetri lipat dan empat simetri putar.</li>
        </ul>
      </div>

      {/* ✅ Rumus */}
      <div className="box-section box-rumus">
        <h2>✏️ Rumus Persegi</h2>
        <ul>
          <li><b>Luas (L)</b> = sisi × sisi</li>
          <li><b>Keliling (K)</b> = 4 × sisi</li>
        </ul>
      </div>

      {/* ✅ Area Eksperimen */}
      <div className="box-section box-eksperimen">
        <h2>☑ Area Eksperimen Siswa</h2>
        <p>Masukkan panjang sisi persegi (dalam cm):</p>
        <input
          type="number"
          value={sisi}
          onChange={(e) => setSisi(e.target.value)}
          placeholder="contoh: 5"
        />
        <button onClick={hitung}>Hitung</button>
        {luas !== null && (
          <p>
            <b>Luas:</b> {luas} cm² <br />
            <b>Keliling:</b> {keliling} cm
          </p>
        )}
      </div>

      {/* ✅ Soal Latihan */}
      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN SD - Persegi</h2>

        <p><b>Soal 1:</b> Sebuah taman berbentuk persegi memiliki panjang sisi 12 m. Tentukan luas dan keliling taman tersebut!</p>
        <p><b>Soal 2:</b> Sebuah ubin lantai berbentuk persegi memiliki luas 49 cm². Berapa panjang sisi ubin tersebut?</p>
        <p><b>Soal 3:</b> Diketahui sebuah persegi memiliki keliling 64 cm. Tentukan panjang sisinya!</p>
        <p><b>Soal 4:</b> (Disertai gambar) Sebuah papan nama berbentuk persegi dengan sisi 1,2 m akan diberi bingkai aluminium. Hitung panjang aluminium yang dibutuhkan!</p>
      </div>

      <footer className="footer-persegi">
        © 2026 GeoMath | Materi Bangun Datar Persegi
      </footer>
    </div>
  );
}

export default Persegi;
