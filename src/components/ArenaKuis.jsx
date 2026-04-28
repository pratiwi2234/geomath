import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/ArenaKuis.css";

function ArenaKuis() {

  const location = useLocation();
  const navigate = useNavigate();

  const kuis = location.state?.kuis;

  const [indexSoal, setIndexSoal] = useState(0);
  const [skor, setSkor] = useState(0);
  const [timer, setTimer] = useState(20);
  const [penjelasan, setPenjelasan] = useState("");
  const [statusJawaban, setStatusJawaban] = useState("");

  useEffect(() => {

    if (timer === 0) {
      soalBerikutnya();
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [timer]);


  if (!kuis) {
    return (
      <div className="arena-kuis-container">
        <h2>Kuis tidak ditemukan</h2>
        <button onClick={() => navigate("/arena")}>
          Kembali
        </button>
      </div>
    );
  }


  const soal = kuis.soal[indexSoal];


  const pilihJawaban = (pilihan) => {

    if (pilihan === soal.jawaban) {

      setSkor((prev) => prev + 10);
      setStatusJawaban("benar");

    } else {

      setStatusJawaban("salah");

    }

    setPenjelasan(soal.penjelasan);

  };


  const soalBerikutnya = () => {

    setPenjelasan("");
    setStatusJawaban("");
    setTimer(20);

    setIndexSoal((prev) => prev + 1);

  };


  if (indexSoal >= kuis.soal.length) {

    let ranking = "👍 Bagus";

    if (skor >= 80) ranking = "🥇 Hebat!";
    else if (skor >= 60) ranking = "🥈 Lumayan!";
    else if (skor >= 40) ranking = "🥉 Coba lagi!";

    return (

      <div className="arena-kuis-container">

        <h1>🏁 Kuis Selesai</h1>

        <h2>Skor Akhir: {skor}</h2>

        <h3>{ranking}</h3>

        <button
          className="btn-kembali"
          onClick={() => navigate("/arena")}
        >
          🔙 Kembali ke Arena
        </button>

      </div>

    );
  }


  const progress =
    ((indexSoal + 1) / kuis.soal.length) * 100;


  return (

    <div className="arena-kuis-container">

      <button
        className="btn-kembali"
        onClick={() => navigate("/arena")}
      >
        🔙 Kembali
      </button>

      <h1 className="judul-kuis">{kuis.judul}</h1>

      <h3>
        Soal {indexSoal + 1} dari {kuis.soal.length}
      </h3>


      {/* Progress Bar */}

      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${progress}%` }}
        ></div>
      </div>


      {/* Timer */}

      <h3 className="timer">⏱️ {timer}</h3>


      {/* Pertanyaan */}

      <div className="pertanyaan-box">

        <h2>{soal.pertanyaan}</h2>

      </div>


      {/* Pilihan Jawaban */}

      <div className="opsi-container">

        <button onClick={() => pilihJawaban("A")}>
          A. {soal.A}
        </button>

        <button onClick={() => pilihJawaban("B")}>
          B. {soal.B}
        </button>

        <button onClick={() => pilihJawaban("C")}>
          C. {soal.C}
        </button>

        <button onClick={() => pilihJawaban("D")}>
          D. {soal.D}
        </button>

      </div>


      {/* Animasi benar salah */}

      {statusJawaban === "benar" && (
        <h3 className="jawaban-benar">✔ Jawaban Benar!</h3>
      )}

      {statusJawaban === "salah" && (
        <h3 className="jawaban-salah">✖ Jawaban Salah!</h3>
      )}


      {/* Penjelasan */}

      {penjelasan && (

        <div className="penjelasan-box">

          <h3>📘 Penjelasan</h3>

          <p>{penjelasan}</p>

          <button
            className="btn-next"
            onClick={soalBerikutnya}
          >
            Soal Berikutnya →
          </button>

        </div>

      )}

    </div>

  );
}

export default ArenaKuis;