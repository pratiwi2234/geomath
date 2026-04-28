import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/MateriSejarah.css";

function MateriSejarah() {
  const navigate = useNavigate();
  const [materiGuru, setMateriGuru] = useState([]);

  useEffect(() => {

    // Sparkle background
    const container = document.querySelector(".materi-sejarah-container");

    for (let i = 0; i < 25; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }

    // Ambil materi dari guru
    const data = JSON.parse(localStorage.getItem("materi")) || [];
    const sejarah = data.filter((item) => item.kelas === "sejarah");
    setMateriGuru(sejarah);

  }, []);

  return (
    <div className="materi-sejarah-container">

      <h1 className="judul-sejarah">📚 Sejarah Perkembangan Geometri</h1>

      <button
        className="btn-kembali"
        onClick={() => navigate("/materi/geometri")}
      >
        🔙 Kembali ke Halaman Materi Geometri
      </button>

      <p className="deskripsi-sejarah">
        Geometri telah berkembang sejak ribuan tahun lalu sebagai bagian penting
        dari kehidupan manusia. Dari peradaban kuno hingga dunia pendidikan modern,
        geometri membentuk dasar berpikir logis, spasial, dan matematis yang kita gunakan hari ini.
      </p>

      {/* Materi Sejarah Tetap */}
      <div className="materi-sejarah-grid">

        <div className="materi-sejarah-card card-1">
          <h3>🏺 Zaman Mesir dan Babilonia Kuno</h3>
          <p>
            Sekitar 3000 SM, bangsa Mesir Kuno menggunakan prinsip geometri untuk
            membangun piramida dan mengukur lahan akibat banjir Sungai Nil.
          </p>
        </div>

        <div className="materi-sejarah-card card-2">
          <h3>🏛️ Zaman Yunani Kuno</h3>
          <p>
            Tokoh penting seperti Thales dan Pythagoras mengembangkan pembuktian logis.
            Euclid menulis buku Elements yang menjadi dasar geometri modern.
          </p>
        </div>

        <div className="materi-sejarah-card card-3">
          <h3>🌙 Zaman Keemasan Islam</h3>
          <p>
            Ilmuwan seperti Al-Khwarizmi mengembangkan konsep matematika dan geometri
            untuk astronomi dan arsitektur.
          </p>
        </div>

        <div className="materi-sejarah-card card-4">
          <h3>📐 Zaman Modern</h3>
          <p>
            René Descartes memperkenalkan koordinat kartesius yang menghubungkan
            aljabar dan geometri.
          </p>
        </div>

        <div className="materi-sejarah-card card-5">
          <h3>🎓 Geometri dalam Pendidikan</h3>
          <p>
            Di sekolah dasar siswa mempelajari bentuk dasar seperti segitiga,
            persegi, dan lingkaran serta konsep luas dan keliling.
          </p>
        </div>

        <div className="materi-sejarah-card card-6">
          <h3>💡 Geometri dalam Kehidupan</h3>
          <p>
            Geometri digunakan dalam desain bangunan, animasi, teknologi 3D,
            dan berbagai bidang ilmu lainnya.
          </p>
        </div>

      </div>

      {/* Materi Upload Guru */}
      {materiGuru.length > 0 && (
        <>
          <h2 className="judul-tambahan">📂 Materi Tambahan dari Guru</h2>

          <div className="materi-sejarah-grid">

            {materiGuru.map((item, index) => (
              <div className="materi-sejarah-card card-3" key={index}>

                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>

                {item.file && (
                  <a href={item.file} download={item.namaFile}>
                    📥 Download Materi
                  </a>
                )}

              </div>
            ))}

          </div>
        </>
      )}

      <footer className="footer-sejarah">
        © 2026 GeoMath | Dibuat untuk pembelajaran interaktif
      </footer>

    </div>
  );
}

export default MateriSejarah;
