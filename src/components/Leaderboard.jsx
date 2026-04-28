import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Leaderboard.css";

function Leaderboard() {

  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {

    const leaderboard =
      JSON.parse(localStorage.getItem("leaderboard")) || [];

    const sorted = leaderboard.sort((a, b) => b.nilai - a.nilai);

    setData(sorted);

  }, []);

  return (
    <div className="leaderboard-container">

      <h1 className="judul-leaderboard">🏆 Leaderboard GeoMath</h1>

      <button
        className="btn-kembali"
        onClick={() => navigate(-1)}
      >
        🔙 Kembali
      </button>

      {data.length === 0 ? (
        <p className="kosong">Belum ada data nilai siswa</p>
      ) : (
        <div className="table-wrapper">

          <table className="leaderboard-table">

            <thead>
              <tr>
                <th>Rank</th>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Nilai</th>
                <th>Tanggal</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => {

                let rankClass = "";
                if (index === 0) rankClass = "rank-1";
                else if (index === 1) rankClass = "rank-2";
                else if (index === 2) rankClass = "rank-3";

                return (
                  <tr key={index} className={rankClass}>
                    <td>#{index + 1}</td>
                    <td>{item.nama}</td>
                    <td>{item.kategori}</td>
                    <td>{item.nilai}</td>
                    <td>{item.tanggal}</td>
                  </tr>
                );

              })}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default Leaderboard;