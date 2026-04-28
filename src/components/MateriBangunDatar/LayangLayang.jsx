import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/LayangLayang.css";

function LayangLayang() {
  const navigate = useNavigate();
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [luas, setLuas] = useState("");
  const [sisi, setSisi] = useState("");
  const [keliling, setKeliling] = useState("");

  useEffect(() => {
    const container = document.querySelector(".layang-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (d1 && d2) {
      setLuas((0.5 * d1 * d2).toFixed(2));
    }
  };

  const hitungKeliling = () => {
    if (sisi) {
      setKeliling((4 * sisi).toFixed(2));
    }
  };

  return (
    <div className="layang-container">
      <h1 className="judul-layang">🪁 Bangun Datar Layang-Layang</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-layang">
        Layang-layang adalah bangun datar dua dimensi yang memiliki dua pasang
        sisi yang berdekatan sama panjang serta dua diagonal yang saling tegak lurus.
        Bangun ini sering kita temui pada mainan tradisional layang-layang.
      </p>

      <div className="gambar-layang">
        <img src="/assets/layang-layang.svg" alt="Layang-layang" width="280" />
        <p className="label-gambar">
          Gambar Layang-layang dengan titik sudut A, B, C, dan D serta diagonal d₁ dan d₂.
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Layang-Layang</h2>
        <ul>
          <li>Dua pasang sisi yang berdekatan sama panjang.</li>
          <li>Satu pasang sudut berhadapan sama besar.</li>
          <li>Diagonal-diagonalnya berpotongan tegak lurus.</li>
          <li>Salah satu diagonal membagi dua diagonal lainnya.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Layang-Layang</h2>
        <ul>
          <li><b>Luas:</b> ½ × d₁ × d₂</li>
          <li><b>Keliling:</b> 2 × (a + b)</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Area Eksperimen Siswa</h2>

        <p><b>Hitung Luas Layang-Layang</b></p>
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
        {luas && <p>🔹 Luas Layang-layang = {luas} cm²</p>}

        <hr style={{ margin: "30px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <p><b>Hitung Keliling Layang-Layang (sisi sama panjang)</b></p>
        <input
          type="number"
          placeholder="Masukkan panjang sisi (a)"
          value={sisi}
          onChange={(e) => setSisi(e.target.value)}
        />
        <button onClick={hitungKeliling}>Hitung Keliling</button>
        {keliling && <p>🔹 Keliling Layang-layang = {keliling} cm</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah layang-layang memiliki diagonal 30 cm dan 40 cm. 
            Hitunglah luas layang-layang tersebut!
          </li>
          <li>
            Layang-layang memiliki sisi berdekatan masing-masing 8 cm dan 10 cm.
            Hitung keliling layang-layang!
          </li>
          <li>
            Sebuah taman berbentuk layang-layang dengan diagonal 25 m dan 35 m.
            Berapakah luas taman tersebut?
          </li>
        </ol>
      </div>

      <footer className="footer-layang">
        © 2026 GeoMath | Materi Layang-Layang
      </footer>
    </div>
  );
}

export default LayangLayang;
