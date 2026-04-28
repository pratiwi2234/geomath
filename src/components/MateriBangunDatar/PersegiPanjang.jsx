import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/PersegiPanjang.css";

function PersegiPanjang() {
  const navigate = useNavigate();
  const [panjang, setPanjang] = useState("");
  const [lebar, setLebar] = useState("");
  const [hasil, setHasil] = useState({ keliling: null, luas: null });

  useEffect(() => {
    const container = document.querySelector(".persegipanjang-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitung = () => {
    const p = parseFloat(panjang);
    const l = parseFloat(lebar);
    if (isNaN(p) || isNaN(l)) return alert("Masukkan angka yang valid!");
    setHasil({
      keliling: 2 * (p + l),
      luas: p * l,
    });
  };

  return (
    <div className="persegipanjang-container">
      <h1 className="judul-persegipanjang">▭ Persegi Panjang</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-persegipanjang">
        <strong>Persegi panjang</strong> adalah bangun datar dua dimensi yang
        memiliki dua pasang sisi sejajar dan empat sudut siku-siku.
        Panjang sisi-sisinya yang berhadapan sama panjang. Persegi panjang
        sering dijumpai dalam kehidupan sehari-hari seperti papan tulis, pintu,
        layar, atau buku.
      </p>

      {/* 📐 Gambar Persegi Panjang */}
      <div className="gambar-persegipanjang">
        <svg width="300" height="200" viewBox="0 0 300 200">
          {/* Bangun */}
          <rect x="30" y="30" width="240" height="140" fill="#4cc9f0" stroke="#fff" strokeWidth="3" />

          {/* Titik sudut */}
          <text x="25" y="25" fill="#fff" fontSize="16">A</text>
          <text x="275" y="25" fill="#fff" fontSize="16">B</text>
          <text x="275" y="190" fill="#fff" fontSize="16">C</text>
          <text x="25" y="190" fill="#fff" fontSize="16">D</text>

          {/* Panah sisi */}
          <line x1="30" y1="20" x2="270" y2="20" stroke="#fff" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="135" y="15" fill="#fff" fontSize="12">Sisi Panjang (p)</text>

          <line x1="290" y1="30" x2="290" y2="170" stroke="#fff" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="295" y="110" fill="#fff" fontSize="12" transform="rotate(90,295,110)">Sisi Lebar (l)</text>

          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="#fff" />
            </marker>
          </defs>
        </svg>
        <p className="label-gambar">Gambar Persegi Panjang ABCD</p>
      </div>

      {/* 🔹 Ciri-ciri */}
      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Persegi Panjang</h2>
        <ul>
          <li>Memiliki dua pasang sisi sejajar yang sama panjang.</li>
          <li>Keempat sudutnya siku-siku (90°).</li>
          <li>Diagonal-diagonalnya sama panjang dan saling berpotongan di tengah.</li>
          <li>Sisi-sisi yang berhadapan sejajar.</li>
        </ul>
      </div>

      {/* 🔸 Rumus */}
      <div className="box-section box-rumus">
        <h2>📘 Rumus Persegi Panjang</h2>
        <ul>
          <li><strong>Keliling (K)</strong> = 2 × (panjang + lebar)</li>
          <li><strong>Luas (L)</strong> = panjang × lebar</li>
        </ul>
      </div>

      {/* 🧮 Eksperimen */}
      <div className="box-section box-eksperimen">
        <h2>🧮 Area Eksperimen Siswa</h2>
        <p>Masukkan nilai panjang dan lebar untuk menghitung luas dan keliling persegi panjang!</p>
        <div>
          <input
            type="number"
            placeholder="Panjang"
            value={panjang}
            onChange={(e) => setPanjang(e.target.value)}
          />
          <input
            type="number"
            placeholder="Lebar"
            value={lebar}
            onChange={(e) => setLebar(e.target.value)}
          />
          <button onClick={hitung}>Hitung</button>
        </div>
        {hasil.luas && (
          <div style={{ marginTop: "15px" }}>
            <p><strong>Keliling:</strong> {hasil.keliling}</p>
            <p><strong>Luas:</strong> {hasil.luas}</p>
          </div>
        )}
      </div>

      {/* 🧠 Soal Latihan */}
      <div className="box-section box-soal">
        <h2>🧠 Soal Latihan OSN SD (Fase C)</h2>
        <ol>
          <li>
            Sebuah papan tulis berbentuk persegi panjang memiliki panjang 120 cm dan lebar 80 cm.
            Hitunglah luas dan keliling papan tulis tersebut!
          </li>
          <li>
            Sebuah taman berbentuk persegi panjang memiliki keliling 60 meter dan panjang 20 meter.
            Tentukan lebarnya dan hitung luas taman tersebut.
          </li>
          <li>
            Sebuah layar proyektor berbentuk persegi panjang memiliki perbandingan panjang dan lebar 4 : 3.
            Jika kelilingnya 70 cm, berapakah ukuran panjang dan lebarnya?
          </li>
        </ol>
      </div>

      <footer className="footer-persegipanjang">
        © 2026 GeoMath | Materi Geometri Persegi Panjang
      </footer>
    </div>
  );
}

export default PersegiPanjang;
