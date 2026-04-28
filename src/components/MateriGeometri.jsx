import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/MateriGeometri.css";

function MateriGeometri() {
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector(".materigeometri-container");

    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      container.appendChild(sparkle);
    }
  }, []);

  return (
    <div className="materigeometri-container">

      {/* Judul */}
      <h1 className="judul-materigeometri">
        📐 Materi Pembelajaran Geometri
      </h1>

      {/* Deskripsi */}
      <p className="deskripsi-materigeometri">
        Pada halaman ini siswa dapat mempelajari konsep dasar geometri.
        Materi dibagi menjadi tiga bagian yaitu sejarah perkembangan geometri,
        materi geometri kelas V, dan materi geometri kelas VI.
      </p>

      {/* Grid Kartu */}
      <div className="materigeometri-grid">

        {/* Sejarah Geometri */}
        <div
          className="materigeometri-card card-sejarah"
          onClick={() => navigate("/materi/sejarah")}
        >
          <h3>📚 Sejarah Geometri</h3>
          <p>
            Pelajari bagaimana geometri berkembang dari zaman kuno hingga
            menjadi ilmu penting dalam matematika modern.
          </p>
        </div>

        {/* Kelas V */}
        <div
          className="materigeometri-card card-kelas5"
          onClick={() => navigate("/kelas5")}
        >
          <h3>📏 Geometri Kelas V</h3>
          <p>
            Materi pengenalan bangun datar seperti persegi, segitiga,
            dan lingkaran serta konsep keliling dan luas.
          </p>
        </div>

        {/* Kelas VI */}
        <div
          className="materigeometri-card card-kelas6"
          onClick={() => navigate("/kelas6")}
        >
          <h3>📦 Geometri Kelas VI</h3>
          <p>
            Materi bangun ruang seperti kubus, balok, prisma,
            serta konsep volume dan luas permukaan.
          </p>
        </div>

      </div>

      {/* Tombol kembali */}
      <button
        className="btn-kembali"
        onClick={() => navigate("/dashboard/siswa")}
      >
        🔙 Kembali ke Dashboard Siswa
      </button>

      {/* Footer */}
      <footer className="materigeometri-footer">
        © 2026 GeoMath | Media Pembelajaran Interaktif Geometri
      </footer>

    </div>
  );
}

export default MateriGeometri;
