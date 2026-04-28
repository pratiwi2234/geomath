import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Kubus.css";
import kubusImg from "/assets/kubus.svg"; // gambar ilustrasi kubus (opsional)

function Kubus() {
  const navigate = useNavigate();
  const [sisi, setSisi] = useState("");
  const [luas, setLuas] = useState("");
  const [volume, setVolume] = useState("");

  useEffect(() => {
    const container = document.querySelector(".kubus-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (sisi) {
      setLuas((6 * sisi * sisi).toFixed(2));
    }
  };

  const hitungVolume = () => {
    if (sisi) {
      setVolume((sisi ** 3).toFixed(2));
    }
  };

  return (
    <div className="kubus-container">
      <h1 className="judul-kubus">📦 Bangun Ruang Kubus</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-ruang")}>
        🔙 Kembali ke Bangun Ruang
      </button>

      <p className="deskripsi-kubus">
        Kubus adalah bangun ruang tiga dimensi yang memiliki 6 sisi berbentuk
        persegi sama besar, 8 titik sudut, dan 12 rusuk yang sama panjang.
        Kubus sering dijumpai dalam kehidupan sehari-hari seperti dadu,
        kotak, dan rubik.
      </p>

      <div className="gambar-kubus">
        <img src={kubusImg} alt="Kubus" width="300" />
        <p className="label-gambar">
          Gambar Kubus dengan titik sudut A, B, C, D, E, F, G, H
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Kubus</h2>
        <ul>
          <li>Memiliki 6 sisi berbentuk persegi yang sama besar.</li>
          <li>Memiliki 12 rusuk yang sama panjang.</li>
          <li>Memiliki 8 titik sudut.</li>
          <li>Setiap sudutnya siku-siku.</li>
          <li>Semua diagonal bidangnya sama panjang.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Kubus</h2>
        <ul>
          <li><b>Luas Permukaan:</b> 6 × s²</li>
          <li><b>Volume:</b> s³</li>
          <li><b>Diagonal Ruang:</b> s√3</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>
        <p><b>Hitung Luas Permukaan & Volume Kubus</b></p>
        <input
          type="number"
          placeholder="Masukkan panjang sisi (s)"
          value={sisi}
          onChange={(e) => setSisi(e.target.value)}
        />
        <button onClick={hitungLuas}>Hitung Luas</button>
        <button onClick={hitungVolume}>Hitung Volume</button>

        {luas && <p>🔹 Luas Permukaan = {luas} cm²</p>}
        {volume && <p>🔹 Volume = {volume} cm³</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah kubus memiliki panjang rusuk 8 cm. Hitunglah luas permukaan dan volumenya!
          </li>
          <li>
            Jika volume sebuah kubus adalah 216 cm³, berapakah panjang rusuk kubus tersebut?
          </li>
          <li>
            Sebuah dadu memiliki panjang rusuk 4 cm. Berapakah panjang diagonal ruangnya?
          </li>
        </ol>
      </div>

      <footer className="footer-kubus">
        © 2026 GeoMath | Materi Kubus
      </footer>
    </div>
  );
}

export default Kubus;
