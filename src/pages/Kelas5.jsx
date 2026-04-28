import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Kelas5.css";

function Kelas5() {

  const navigate = useNavigate();
  const [materiGuru, setMateriGuru] = useState([]);

  useEffect(() => {

    /* animasi sparkle */
    const container = document.querySelector(".materi-utama-container");

    if (container) {
      for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        sparkle.style.animationDelay = Math.random() * 5 + "s";
        container.appendChild(sparkle);
      }
    }

    /* mengambil materi dari localStorage */
    const dataMateri =
      JSON.parse(localStorage.getItem("materi")) || [];

    /* filter materi kelas 5 */
    const filterKelas5 =
      dataMateri.filter((item) => item.kelas === "kelas5");

    setMateriGuru(filterKelas5);

  }, []);

  return (

    <div className="materi-utama-container">

      <h1 className="judul-materi">
        📘 Materi Geometri Kelas V
      </h1>

      <button
        className="btn-kembali"
        onClick={() => navigate("/materi/geometri")}
      >
        🔙 Kembali ke Materi Geometri
      </button>

      <p className="deskripsi-materi">
        Pilih materi geometri kelas V yang ingin dipelajari.
      </p>


      {/* Materi utama */}
      <div className="materi-grid">

        <div
          className="materi-card card-1"
          onClick={() => navigate("/bangun-datar")}
        >
          <h3>📐</h3>
          <p>Geometri Bangun Datar</p>
        </div>

        <div
          className="materi-card card-2"
          onClick={() => navigate("/sudut")}
        >
          <h3>📏</h3>
          <p>Sudut</p>
        </div>

      </div>


      {/* Materi tambahan dari guru */}
      <h2 className="judul-tambahan">
        📂 Materi Tambahan dari Guru
      </h2>

      <div className="materi-grid">

        {materiGuru.length === 0 ? (

          <p className="kosong">
            Belum ada materi yang diupload guru.
          </p>

        ) : (

          materiGuru.map((item, index) => (

            <div
              key={index}
              className="materi-card card-guru"
            >

              <h3>{item.judul}</h3>

              <p>{item.deskripsi}</p>

              {item.file && (

                <button
                  className="btn-buka"
                  onClick={() =>
                    navigate("/lihat-materi", {
                      state: { file: item.file }
                    })
                  }
                >
                  📖 Buka Materi
                </button>

              )}

            </div>

          ))

        )}

      </div>


      <footer className="footer-materi">
        © 2026 GeoMath | Materi Kelas V
      </footer>

    </div>

  );
}

export default Kelas5;