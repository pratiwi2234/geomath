import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Lingkaran.css";
import lingkaranImg from "/assets/lingkaran.svg"; // ✅ gunakan gambar kamu

function Lingkaran() {
  const navigate = useNavigate();
  const [r, setR] = useState("");
  const [luas, setLuas] = useState("");
  const [keliling, setKeliling] = useState("");

  // ✨ Efek kilau kecil di background
  useEffect(() => {
    const container = document.querySelector(".lingkaran-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (r) {
      setLuas((Math.PI * r * r).toFixed(2));
    }
  };

  const hitungKeliling = () => {
    if (r) {
      setKeliling((2 * Math.PI * r).toFixed(2));
    }
  };

  return (
    <div className="lingkaran-container">
      <h1 className="judul-lingkaran">⚪ Bangun Datar Lingkaran</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-lingkaran">
        Lingkaran adalah bangun datar yang dibentuk oleh himpunan semua titik
        yang berjarak sama dari satu titik pusat. Dalam kehidupan sehari-hari,
        bentuk lingkaran banyak ditemukan seperti roda, jam dinding, atau piring.
      </p>

      <div className="gambar-lingkaran">
        <img src={lingkaranImg} alt="Gambar Lingkaran" width="300" />
        <p className="label-gambar">
          Gambar Lingkaran dengan pusat O, jari-jari OA, diameter AB, busur AC,
          juring (kuning), dan tembereng (hijau).
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Lingkaran</h2>
        <ul>
          <li>Memiliki satu titik pusat (O).</li>
          <li>Memiliki jari-jari (r) yang jaraknya sama dari pusat ke keliling.</li>
          <li>Diameter (d) adalah dua kali jari-jari.</li>
          <li>Tidak memiliki sisi dan sudut.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Lingkaran</h2>
        <ul>
          <li>
            <b>Luas (L)</b> = π × r²
          </li>
          <li>
            <b>Keliling (K)</b> = 2 × π × r
          </li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>
        <p>
          <b>Hitung Luas dan Keliling Lingkaran</b>
        </p>
        <input
          type="number"
          placeholder="Masukkan jari-jari (r)"
          value={r}
          onChange={(e) => setR(e.target.value)}
        />
        <div className="btn-group">
          <button onClick={hitungLuas}>Hitung Luas</button>
          <button onClick={hitungKeliling}>Hitung Keliling</button>
        </div>

        {luas && <p>🔹 Luas = {luas} cm²</p>}
        {keliling && <p>🔹 Keliling = {keliling} cm</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>
            Sebuah lingkaran memiliki jari-jari 14 cm. Hitung luas dan keliling
            lingkaran tersebut!
          </li>
          <li>
            Sebuah roda sepeda memiliki diameter 70 cm. Berapa keliling roda
            tersebut?
          </li>
          <li>
            Sebuah taman berbentuk lingkaran memiliki jari-jari 7 m. Berapa
            luas taman tersebut?
          </li>
        </ol>
      </div>

      <footer className="footer-lingkaran">
        © 2026 GeoMath | Materi Lingkaran
      </footer>
    </div>
  );
}

export default Lingkaran;
