import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/DataProgresSiswa.css";

function DataProgresSiswa() {
  const navigate = useNavigate();
  const [daftarSiswa, setDaftarSiswa] = useState([]);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const siswa = users.filter((u) => u.role === "siswa");

    const denganNilai = siswa.map((s) => {
      const progres = s.progres || {};
      const jumlahMateri = Object.keys(progres).length;

      const rataRata =
        jumlahMateri > 0
          ? Object.values(progres).reduce(
              (acc, cur) => acc + cur.nilai,
              0
            ) / jumlahMateri
          : 0;

      let level = "Pemula";
      if (rataRata >= 85) level = "Master";
      else if (rataRata >= 70) level = "Mahir";
      else if (rataRata >= 50) level = "Menengah";

      return {
        ...s,
        rataRata,
        level,
      };
    });

    const sorted = denganNilai.sort(
      (a, b) => b.rataRata - a.rataRata
    );

    setDaftarSiswa(sorted);
  }, []);

  return (
    <div className="berlatih-container">
      <h1>📊 Progres Belajar Siswa</h1>

      {daftarSiswa.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          Belum ada data siswa.
        </p>
      ) : (
        <div className="tabel-wrapper">
          <table className="tabel-siswa">
            <thead>
              <tr>
                <th>Peringkat</th>
                <th>Nama / Email</th>
                <th>Kelas</th>
                <th>Rata-rata Nilai</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
              {daftarSiswa.map((siswa, index) => (
                <tr key={index}>
                  <td>
                    {index === 0 && "🥇"}
                    {index === 1 && "🥈"}
                    {index === 2 && "🥉"}
                    {index > 2 && index + 1}
                  </td>
                  <td>{siswa.email}</td>
                  <td>{siswa.kelas}</td>
                  <td>{siswa.rataRata.toFixed(1)}</td>
                  <td>{siswa.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button
        className="btn-kembali"
        onClick={() => navigate("/dashboard/guru")}
      >
        ⬅️ Kembali ke Dashboard Guru
      </button>
    </div>
  );
}

export default DataProgresSiswa;