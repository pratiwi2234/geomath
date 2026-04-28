import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Trapesium.css";
import trapesiumImg from "/assets/trapesium.svg";

function Trapesium() {
  const navigate = useNavigate();
  const [atas, setAtas] = useState("");
  const [bawah, setBawah] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [sisiMiring, setSisiMiring] = useState("");
  const [luas, setLuas] = useState("");
  const [keliling, setKeliling] = useState("");

  useEffect(() => {
    const container = document.querySelector(".trapesium-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (atas && bawah && tinggi) {
      const hasil = ((parseFloat(atas) + parseFloat(bawah)) * tinggi) / 2;
      setLuas(hasil.toFixed(2));
    }
  };

  const hitungKeliling = () => {
    if (atas && bawah && sisiMiring) {
      const hasil =
        parseFloat(atas) + parseFloat(bawah) + 2 * parseFloat(sisiMiring);
      setKeliling(hasil.toFixed(2));
    }
  };

  return (
    <div className="trapesium-container">
      <h1 className="judul-trapesium">🔺 Bangun Datar Trapesium</h1>

      <button className="btn-kembali" onClick={() => navigate("/bangun-datar")}>
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-trapesium">
        Trapesium adalah bangun datar dua dimensi yang memiliki sepasang sisi
        sejajar dan dua sisi tidak sejajar. Berdasarkan bentuknya, trapesium
        dapat dibedakan menjadi trapesium sama kaki, siku-siku, dan sembarang.
      </p>

      <div className="gambar-trapesium">
        <img src={trapesiumImg} alt="Trapesium" width="320" height="220" />
        <p className="label-gambar">
          Gambar Trapesium ABCD dengan sisi atas, sisi bawah, tinggi, dan sisi miring.
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Trapesium</h2>
        <ul>
          <li>Memiliki sepasang sisi sejajar.</li>
          <li>Memiliki empat titik sudut.</li>
          <li>Pada trapesium sama kaki, kedua sisi miringnya sama panjang.</li>
          <li>Memiliki dua diagonal yang dapat berpotongan di satu titik.</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Trapesium</h2>
        <ul>
          <li><b>Luas (L)</b> = ½ × (jumlah sisi sejajar) × tinggi</li>
          <li><b>Keliling (K)</b> = sisi atas + sisi bawah + 2 × sisi miring</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>

        <p><b>Hitung Luas Trapesium</b></p>
        <input
          type="number"
          placeholder="Masukkan sisi atas"
          value={atas}
          onChange={(e) => setAtas(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan sisi bawah"
          value={bawah}
          onChange={(e) => setBawah(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi"
          value={tinggi}
          onChange={(e) => setTinggi(e.target.value)}
        />
        <button onClick={hitungLuas}>Hitung Luas</button>
        {luas && <p>🔹 Luas Trapesium = {luas} cm²</p>}

        <hr style={{ margin: "30px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <p><b>Hitung Keliling Trapesium</b></p>
        <input
          type="number"
          placeholder="Masukkan sisi miring"
          value={sisiMiring}
          onChange={(e) => setSisiMiring(e.target.value)}
        />
        <button onClick={hitungKeliling}>Hitung Keliling</button>
        {keliling && <p>🔹 Keliling Trapesium = {keliling} cm</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>Sebuah trapesium memiliki sisi atas 10 cm, sisi bawah 18 cm, dan tinggi 6 cm. Hitunglah luasnya!</li>
          <li>Jika sisi atas 12 cm, sisi bawah 20 cm, dan sisi miring 8 cm, berapa kelilingnya?</li>
          <li>Sebuah trapesium memiliki luas 240 cm² dan tinggi 8 cm. Jika sisi atas 20 cm, berapakah sisi bawahnya?</li>
        </ol>
      </div>

      <footer className="footer-trapesium">
        © 2026 GeoMath | Materi Trapesium
      </footer>
    </div>
  );
}

export default Trapesium;
