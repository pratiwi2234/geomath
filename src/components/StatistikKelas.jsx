import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/StatistikKelas.css";

function StatistikKelas() {
  const navigate = useNavigate();
  const [dataKelas, setDataKelas] = useState({
    kelas5: { rata: 0, jumlah: 0, terbaik: null },
    kelas6: { rata: 0, jumlah: 0, terbaik: null },
  });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const siswa = users.filter((u) => u.role === "siswa");

    const hitungData = (kelas) => {
      const siswaKelas = siswa.filter((s) => s.kelas === kelas);

      if (siswaKelas.length === 0)
        return { rata: 0, jumlah: 0, terbaik: null };

      const denganNilai = siswaKelas.map((s) => {
        const progres = s.progres || {};
        const jumlahMateri = Object.keys(progres).length;

        const rataRata =
          jumlahMateri > 0
            ? Object.values(progres).reduce(
                (acc, cur) => acc + cur.nilai,
                0
              ) / jumlahMateri
            : 0;

        return { ...s, rataRata };
      });

      const rataKelas =
        denganNilai.reduce((acc, s) => acc + s.rataRata, 0) /
        denganNilai.length;

      const terbaik = denganNilai.sort(
        (a, b) => b.rataRata - a.rataRata
      )[0];

      return {
        rata: rataKelas,
        jumlah: siswaKelas.length,
        terbaik,
      };
    };

    setDataKelas({
      kelas5: hitungData("5"),
      kelas6: hitungData("6"),
    });
  }, []);

  return (
    <div className="berlatih-container">
      <h1>📊 Statistik Per Kelas</h1>

      <div className="dashboard-grid">
        <div className="soal-card rata-card">
          <h3>🏫 Kelas 5</h3>
          <p>Jumlah Siswa: {dataKelas.kelas5.jumlah}</p>
          <p>Rata-rata: {dataKelas.kelas5.rata.toFixed(1)}</p>
          {dataKelas.kelas5.terbaik && (
            <p>🥇 Terbaik: {dataKelas.kelas5.terbaik.email}</p>
          )}
        </div>

        <div className="soal-card rata-card">
          <h3>🏫 Kelas 6</h3>
          <p>Jumlah Siswa: {dataKelas.kelas6.jumlah}</p>
          <p>Rata-rata: {dataKelas.kelas6.rata.toFixed(1)}</p>
          {dataKelas.kelas6.terbaik && (
            <p>🥇 Terbaik: {dataKelas.kelas6.terbaik.email}</p>
          )}
        </div>
      </div>

      {/* GRAFIK CUSTOM */}
      <h2 style={{ marginTop: "50px" }}>📈 Perbandingan Rata-rata</h2>

      <div className="custom-chart">
        <div className="chart-bar-wrapper">
          <div
            className="chart-bar kelas5-bar"
            style={{ height: `${dataKelas.kelas5.rata}%` }}
          >
            <span>{dataKelas.kelas5.rata.toFixed(1)}</span>
          </div>
          <p>Kelas 5</p>
        </div>

        <div className="chart-bar-wrapper">
          <div
            className="chart-bar kelas6-bar"
            style={{ height: `${dataKelas.kelas6.rata}%` }}
          >
            <span>{dataKelas.kelas6.rata.toFixed(1)}</span>
          </div>
          <p>Kelas 6</p>
        </div>
      </div>

      <button
        className="btn-kembali"
        onClick={() => navigate("/dashboard/guru")}
      >
        ⬅️ Kembali ke Dashboard Guru
      </button>
    </div>
  );
}

export default StatistikKelas;