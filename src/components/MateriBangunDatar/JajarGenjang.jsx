import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/JajarGenjang.css";
import jajarGenjangImg from "/assets/jajar-genjang.svg";

function JajarGenjang() {
  const navigate = useNavigate();
  const [alas, setAlas] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [sisiMiring, setSisiMiring] = useState("");
  const [luas, setLuas] = useState("");
  const [keliling, setKeliling] = useState("");

  useEffect(() => {
    const container = document.querySelector(".jajargenjang-container");
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  const hitungLuas = () => {
    if (alas && tinggi) {
      setLuas((alas * tinggi).toFixed(2));
    }
  };

  const hitungKeliling = () => {
    if (alas && sisiMiring) {
      setKeliling((2 * (parseFloat(alas) + parseFloat(sisiMiring))).toFixed(2));
    }
  };

  return (
    <div className="jajargenjang-container">
      <h1 className="judul-jajargenjang">📐 Bangun Datar Jajar Genjang</h1>

      <button
        className="btn-kembali"
        onClick={() => navigate("/bangun-datar")}
      >
        🔙 Kembali ke Bangun Datar
      </button>

      <p className="deskripsi-jajargenjang">
        Jajar genjang adalah bangun datar dua dimensi yang memiliki dua pasang
        sisi yang berhadapan sejajar dan sama panjang. Sudut-sudut yang
        berhadapan juga sama besar. Jajar genjang sering digunakan untuk
        menghitung luas bidang miring seperti atap rumah atau bidang kerja
        mesin.
      </p>

      <div className="gambar-jajargenjang">
        <img
          src={jajarGenjangImg}
          alt="Jajar Genjang"
          width="300"
          height="200"
        />
        <p className="label-gambar">
          Gambar Jajar Genjang ABCD dengan alas, tinggi, dan sisi miring.
        </p>
      </div>

      <div className="box-section box-ciri">
        <h2>🔹 Ciri-ciri Jajar Genjang</h2>
        <ul>
          <li>Memiliki dua pasang sisi berhadapan yang sejajar dan sama panjang.</li>
          <li>Sudut berhadapan sama besar.</li>
          <li>Memiliki dua diagonal yang saling membagi dua sama panjang.</li>
          <li>Tidak memiliki sudut siku-siku (kecuali persegi panjang).</li>
        </ul>
      </div>

      <div className="box-section box-rumus">
        <h2>📏 Rumus Jajar Genjang</h2>
        <ul>
          <li><b>Luas (L)</b> = alas × tinggi</li>
          <li><b>Keliling (K)</b> = 2 × (alas + sisi miring)</li>
        </ul>
      </div>

      <div className="box-section box-eksperimen">
        <h2>🧮 Eksperimen Siswa</h2>

        <p><b>Hitung Luas Jajar Genjang</b></p>
        <input
          type="number"
          placeholder="Masukkan panjang alas"
          value={alas}
          onChange={(e) => setAlas(e.target.value)}
        />
        <input
          type="number"
          placeholder="Masukkan tinggi"
          value={tinggi}
          onChange={(e) => setTinggi(e.target.value)}
        />
        <button onClick={hitungLuas}>Hitung Luas</button>
        {luas && <p>🔹 Luas Jajar Genjang = {luas} cm²</p>}

        <hr style={{ margin: "30px 0", border: "1px solid rgba(255,255,255,0.3)" }} />

        <p><b>Hitung Keliling Jajar Genjang</b></p>
        <input
          type="number"
          placeholder="Masukkan sisi miring"
          value={sisiMiring}
          onChange={(e) => setSisiMiring(e.target.value)}
        />
        <button onClick={hitungKeliling}>Hitung Keliling</button>
        {keliling && <p>🔹 Keliling Jajar Genjang = {keliling} cm</p>}
      </div>

      <div className="box-section box-soal">
        <h2>🧩 Soal Latihan OSN (Fase C)</h2>
        <ol>
          <li>Sebuah jajar genjang memiliki alas 10 cm dan tinggi 6 cm. Hitunglah luasnya!</li>
          <li>Sebuah jajar genjang memiliki alas 8 cm dan sisi miring 5 cm. Berapa kelilingnya?</li>
          <li>Jika luas jajar genjang 72 cm² dan alasnya 12 cm, berapa tinggi jajar genjang tersebut?</li>
        </ol>
      </div>

      <footer className="footer-jajargenjang">
        © 2026 GeoMath | Materi Jajar Genjang
      </footer>
    </div>
  );
}

export default JajarGenjang;
