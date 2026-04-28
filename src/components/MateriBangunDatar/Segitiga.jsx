import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Segitiga.css";

function Segitiga() {
  const navigate = useNavigate();
  const [alas, setAlas] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [sisi1, setSisi1] = useState("");
  const [sisi2, setSisi2] = useState("");
  const [sisi3, setSisi3] = useState("");
  const [hasil, setHasil] = useState({ keliling: null, luas: null });

  useEffect(() => {
    const container = document.querySelector(".segitiga-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitung = () => {
    const a = parseFloat(alas);
    const t = parseFloat(tinggi);
    const s1 = parseFloat(sisi1);
    const s2 = parseFloat(sisi2);
    const s3 = parseFloat(sisi3);

    if (isNaN(a) || isNaN(t) || isNaN(s1) || isNaN(s2) || isNaN(s3)) {
      alert("Masukkan semua nilai dengan benar!");
      return;
    }

    setHasil({
      luas: 0.5 * a * t,
      keliling: s1 + s2 + s3,
    });
  };

  return (
    <div className="segitiga-container">
      <h1 className="judul-segitiga">🔺 Segitiga</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-segitiga">
        <strong>Segitiga</strong> adalah bangun datar yang memiliki tiga sisi dan tiga sudut.
        Bentuk segitiga merupakan bentuk dasar dalam geometri dan memiliki banyak jenis,
        seperti segitiga sama sisi, sama kaki, siku-siku, dan sembarang.
        Segitiga banyak ditemukan dalam kehidupan sehari-hari, misalnya pada atap rumah, rambu lalu lintas, atau jembatan.
      </p>

      {/* 📐 Gambar Segitiga */}
      <div className="gambar-segitiga">
        <svg width="300" height="220" viewBox="0 0 300 220">
          {/* Segitiga */}
          <polygon
            points="50,180 250,180 150,50"
            fill="#06d6a0"
            stroke="#fff"
            strokeWidth="3"
          />
          {/* Titik sudut */}
          <text x="40" y="195" fill="#fff" fontSize="16">A</text>
          <text x="255" y="195" fill="#fff" fontSize="16">B</text>
          <text x="145" y="40" fill="#fff" fontSize="16">C</text>

          {/* Label sisi */}
          <text x="145" y="195" fill="#fff" fontSize="12">Sisi AB</text>
          <text x="65" y="110" fill="#fff" fontSize="12" transform="rotate(-55,80,110)">Sisi AC</text>
          <text x="205" y="110" fill="#fff" fontSize="12" transform="rotate(55,205,110)">Sisi BC</text>

          {/* Tinggi */}
          <line x1="150" y1="50" x2="150" y2="180" stroke="#fff" strokeDasharray="5,5" strokeWidth="2" />
          <text x="155" y="120" fill="#fff" fontSize="12">Tinggi (t)</text>
        </svg>
        <p className="label-gambar">Gambar Segitiga ABC</p>
      </div>

      {/* 🔹 Ciri-ciri */}
      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Segitiga</h2>
        <ul>
          <li>Memiliki 3 sisi dan 3 sudut.</li>
          <li>Jumlah ketiga sudutnya selalu 180°.</li>
          <li>Memiliki berbagai jenis berdasarkan sisi dan sudut.</li>
          <li>Dapat membentuk banyak bangun lain jika digabungkan.</li>
        </ul>
      </div>

      {/* 🔸 Rumus */}
      <div className="box-section box-rumus">
        <h2>📘 Rumus Segitiga</h2>
        <ul>
          <li><strong>Luas (L)</strong> = ½ × alas × tinggi</li>
          <li><strong>Keliling (K)</strong> = sisi1 + sisi2 + sisi3</li>
        </ul>
      </div>

      {/* 🧮 Eksperimen */}
      <div className="box-section box-eksperimen">
        <h2>🧮 Area Eksperimen Siswa</h2>
        <p>Masukkan nilai untuk menghitung luas dan keliling segitiga!</p>
        <div>
          <input type="number" placeholder="Alas" value={alas} onChange={(e) => setAlas(e.target.value)} />
          <input type="number" placeholder="Tinggi" value={tinggi} onChange={(e) => setTinggi(e.target.value)} />
          <input type="number" placeholder="Sisi 1" value={sisi1} onChange={(e) => setSisi1(e.target.value)} />
          <input type="number" placeholder="Sisi 2" value={sisi2} onChange={(e) => setSisi2(e.target.value)} />
          <input type="number" placeholder="Sisi 3" value={sisi3} onChange={(e) => setSisi3(e.target.value)} />
          <button onClick={hitung}>Hitung</button>
        </div>
        {hasil.luas && (
          <div style={{ marginTop: "15px" }}>
            <p><strong>Keliling:</strong> {hasil.keliling}</p>
            <p><strong>Luas:</strong> {hasil.luas}</p>
          </div>
        )}
      </div>

      {/* 🧠 Soal OSN */}
      <div className="box-section box-soal">
        <h2>🧠 Soal Latihan OSN SD (Fase C)</h2>
        <ol>
          <li>
            Sebuah segitiga memiliki alas 12 cm dan tinggi 8 cm.
            Hitunglah luas segitiga tersebut!
          </li>
          <li>
            Segitiga PQR memiliki panjang sisi PQ = 10 cm, QR = 8 cm, dan RP = 6 cm.
            Tentukan keliling segitiga tersebut!
          </li>
          <li>
            Sebuah taman berbentuk segitiga sama kaki memiliki keliling 48 m.
            Jika panjang dua sisinya sama dan masing-masing 15 m, berapa panjang sisi alas taman tersebut?
          </li>
        </ol>
      </div>

      <footer className="footer-segitiga">
        © 2026 GeoMath | Materi Geometri Segitiga
      </footer>
    </div>
  );
}

export default Segitiga;
