import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/BelahKetupat.css";
import belahKetupatImg from "/assets/belah-ketupat.svg";

function BelahKetupat() {
  const navigate = useNavigate();
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [sisi, setSisi] = useState("");
  const [luas, setLuas] = useState("");
  const [keliling, setKeliling] = useState("");

  useEffect(() => {
    const container = document.querySelector(".belah-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (d1 && d2) setLuas((0.5 * d1 * d2).toFixed(2));
  };

  const hitungKeliling = () => {
    if (sisi) setKeliling((4 * sisi).toFixed(2));
  };

  return (
    <div className="belah-container">
      <h1 className="judul-belah">🔷 Bangun Datar Belah Ketupat</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-belah">
        Belah ketupat adalah bangun datar dua dimensi yang memiliki empat sisi sama panjang
        dan dua pasang sudut berhadapan yang sama besar. Kedua diagonalnya saling berpotongan
        tegak lurus dan saling membagi dua sama panjang.
      </p>

      <div className="gambar-belah">
        <img src={belahKetupatImg} alt="Belah Ketupat" />
        <p className="label-gambar">
          Gambar belah ketupat dengan diagonal d₁ dan d₂ serta sisi a, b, c, dan d.
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Belah Ketupat</h2>
        <ul>
          <li>Memiliki empat sisi yang sama panjang.</li>
          <li>Diagonal-diagonalnya saling tegak lurus.</li>
          <li>Diagonal membagi dua sudut yang berhadapan.</li>
          <li>Dua pasang sudut berhadapan sama besar.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Belah Ketupat</h2>
        <ul>
          <li><b>Luas:</b> ½ × d₁ × d₂</li>
          <li><b>Keliling:</b> 4 × s</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>

        <p><b>Hitung Luas Belah Ketupat</b></p>
        <input
          type="number"
          placeholder="Masukkan diagonal 1 (d₁)"
          value={d1}
          onChange={(e) => setD1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan diagonal 2 (d₂)"
          value={d2}
          onChange={(e) => setD2(e.target.value)}
        />
        <button onClick={hitungLuas}>Hitung Luas</button>
        {luas && <p>🔹 Luas Belah Ketupat = {luas} cm²</p>}

        <hr style={{ margin: "30px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <p><b>Hitung Keliling Belah Ketupat</b></p>
        <input
          type="number"
          placeholder="Masukkan panjang sisi (s)"
          value={sisi}
          onChange={(e) => setSisi(e.target.value)}
        />
        <button onClick={hitungKeliling}>Hitung Keliling</button>
        {keliling && <p>🔹 Keliling Belah Ketupat = {keliling} cm</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah belah ketupat memiliki diagonal 16 cm dan 12 cm.
            Hitunglah luasnya!
          </li>
          <li>
            Jika sisi belah ketupat adalah 9 cm, hitunglah kelilingnya!
          </li>
          <li>
            Sebuah taman berbentuk belah ketupat memiliki diagonal masing-masing 30 m dan 40 m.
            Berapa luas taman tersebut?
          </li>
        </ol>
      </div>

      <footer className="footer-belah">
        © 2026 GeoMath | Materi Belah Ketupat
      </footer>
    </div>
  );
}

export default BelahKetupat;
