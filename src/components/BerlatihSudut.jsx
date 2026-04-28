import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/BerlatihSudut.css";

const soalSudut = [
  {
    id:1, level:"C1",
    pertanyaan:"Sudut yang besarnya 90° disebut …",
    opsi:["Lancip","Siku-siku","Tumpul","Refleks"],
    jawaban:"Siku-siku",
    penjelasan:"Sudut siku-siku = 90°"
  },
  {
    id:2, level:"C1",
    pertanyaan:"Sudut kurang dari 90° disebut …",
    opsi:["Lancip","Tumpul","Refleks","Lurus"],
    jawaban:"Lancip",
    penjelasan:"Sudut lancip < 90°"
  },
  {
    id:3, level:"C2",
    pertanyaan:"Pojok meja membentuk sudut …",
    opsi:["Lancip","Siku-siku","Tumpul","Refleks"],
    jawaban:"Siku-siku",
    penjelasan:"Pojok meja = 90°"
  },
  {
    id:4, level:"C3",
    pertanyaan:"30° + 60° = …",
    opsi:["60°","90°","120°","180°"],
    jawaban:"90°",
    penjelasan:"Jumlahnya 90°"
  },
  {
    id:5, level:"C4",
    pertanyaan:"Sudut terbesar adalah …",
    opsi:["30°","60°","90°","120°"],
    jawaban:"120°",
    penjelasan:"120° paling besar"
  },
  {
    id:6, level:"C2",
pertanyaan:"Pojok meja biasanya membentuk sudut …",
opsi:["Lancip","Siku-siku","Tumpul","Refleks"],
jawaban:"Siku-siku",
penjelasan:"Pojok meja berbentuk 90°."
},
{
id:7, level:"C2",
pertanyaan:"Jam menunjukkan pukul 03.00, sudutnya adalah …",
opsi:["90°","45°","120°","180°"],
jawaban:"90°",
penjelasan:"Jarum jam membentuk sudut siku-siku."
},
{
id:8, level:"C2",
pertanyaan:"Sudut 120° termasuk jenis …",
opsi:["Lancip","Siku-siku","Tumpul","Refleks"],
jawaban:"Tumpul",
penjelasan:"120° berada antara 90° dan 180°."
},
{
id:9, level:"C2",
pertanyaan:"Sudut refleks adalah sudut yang …",
opsi:["<90°","=90°","90°–180°",">180°"],
jawaban:">180°",
penjelasan:"Sudut refleks lebih dari 180°."
},
{
id:10, level:"C2",
pertanyaan:"Dua garis yang membentuk sudut disebut …",
opsi:["Kaki sudut","Busur","Titik","Lingkaran"],
jawaban:"Kaki sudut",
penjelasan:"Kaki sudut adalah dua garis pembentuk sudut."
},

/* ================= C3 (Menerapkan) ================= */
{
id:11, level:"C3",
pertanyaan:"Sudut A = 30°, sudut B = 60°. Jumlahnya adalah …",
opsi:["60°","90°","100°","120°"],
jawaban:"90°",
penjelasan:"30° + 60° = 90°."
},
{
id:12, level:"C3",
pertanyaan:"Sudut siku-siku ditambah 90° menjadi …",
opsi:["90°","180°","270°","360°"],
jawaban:"180°",
penjelasan:"90° + 90° = 180° (lurus)."
},
{
id:13, level:"C3",
pertanyaan:"Sudut 45° termasuk …",
opsi:["Lancip","Tumpul","Refleks","Lurus"],
jawaban:"Lancip",
penjelasan:"45° kurang dari 90°."
},
{
id:14, level:"C3",
pertanyaan:"Sudut 200° termasuk …",
opsi:["Lancip","Tumpul","Refleks","Siku-siku"],
jawaban:"Refleks",
penjelasan:"200° lebih dari 180°."
},
{
id:15, level:"C3",
pertanyaan:"Sudut pada buku terbuka lebar biasanya …",
opsi:["Lancip","Tumpul","Refleks","Siku-siku"],
jawaban:"Tumpul",
penjelasan:"Buku terbuka membentuk sudut lebih dari 90°."
},

/* ================= C4 (Menganalisis) ================= */
{
id:16, level:"C4",
pertanyaan:"Manakah sudut terbesar?",
opsi:["30°","60°","90°","120°"],
jawaban:"120°",
penjelasan:"120° paling besar."
},
{
id:17, level:"C4",
pertanyaan:"Sudut A lebih kecil dari sudut B jika …",
opsi:["A>B","A<B","A=B","Tidak diketahui"],
jawaban:"A<B",
penjelasan:"Sudut kecil nilainya lebih kecil."
},
{
id:18, level:"C4",
pertanyaan:"Sudut 45° dan 90° dibandingkan, maka …",
opsi:["45° lebih besar","90° lebih besar","Sama","Tidak bisa"],
jawaban:"90° lebih besar",
penjelasan:"90° lebih besar dari 45°."
},
{
id:19, level:"C4",
pertanyaan:"Sudut lancip memiliki ciri …",
opsi:["<90°","=90°",">90°",">180°"],
jawaban:"<90°",
penjelasan:"Sudut lancip kurang dari 90°."
},
{
id:20, level:"C4",
pertanyaan:"Sudut tumpul memiliki ciri …",
opsi:["<90°","=90°","90°–180°",">180°"],
jawaban:"90°–180°",
penjelasan:"Sudut tumpul antara 90°–180°."
},

/* ================= C5 (Evaluasi) ================= */
{
id:21, level:"C5",
pertanyaan:"Apakah sudut 90° termasuk sudut lancip?",
opsi:["Ya","Tidak"],
jawaban:"Tidak",
penjelasan:"90° adalah siku-siku, bukan lancip."
},
{
id:22, level:"C5",
pertanyaan:"Apakah sudut 30° termasuk sudut lancip?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"30° kurang dari 90°."
},
{
id:23, level:"C5",
pertanyaan:"Apakah sudut 200° termasuk sudut refleks?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Lebih dari 180°."
},
{
id:24, level:"C5",
pertanyaan:"Apakah semua sudut tumpul lebih dari 90°?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Sudut tumpul >90°."
},
{
id:25, level:"C5",
pertanyaan:"Apakah sudut lurus sama dengan dua sudut siku-siku?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"90° + 90° = 180°."
}
];

function BerlatihSudut() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [skor, setSkor] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(15);
  const [showNext, setShowNext] = useState(false);

  const soal = soalSudut[index];

  // ⏱️ TIMER
  useEffect(() => {
    if (timer === 0) handleNext();

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // 🎯 JAWAB
  const handleJawab = (opsi) => {
    if (selected) return;

    setSelected(opsi);

    if (opsi === soal.jawaban) {
      setSkor(prev => prev + 1);
    }

    setShowNext(true);
  };

  // ▶️ NEXT
  const handleNext = () => {
    if (index + 1 < soalSudut.length) {
      setIndex(prev => prev + 1);
      setSelected(null);
      setTimer(15);
      setShowNext(false);
    } else {
      simpanLeaderboard();
      navigate("/leaderboard");
    }
  };

  // 🏆 SIMPAN LEADERBOARD
  const simpanLeaderboard = () => {
    const data = JSON.parse(localStorage.getItem("leaderboard")) || [];

    const newData = {
      nama: "Siswa",
      kategori: "Sudut",
      nilai: Math.round((skor / soalSudut.length) * 100),
      tanggal: new Date().toLocaleDateString("id-ID")
    };

    data.push(newData);
    localStorage.setItem("leaderboard", JSON.stringify(data));
  };

  return (
    <div className="game-container">

      {/* 🔙 BACK BUTTON */}
      <button
        className="btn-back"
        onClick={() => navigate("/arena")}
      >
        ⬅️ Kembali
      </button>

      {/* PROGRESS */}
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${((index+1)/soalSudut.length)*100}%` }}
        />
      </div>

      {/* TIMER */}
      <div className="timer">⏱️ {timer}s</div>

      {/* SOAL */}
      <div className="game-card">
        <h2>{index+1}. {soal.pertanyaan}</h2>

        <div className="opsi-container">
          {soal.opsi.map((opsi, i) => {

            let cls = "opsi";

            if (selected) {
              if (opsi === soal.jawaban) cls += " benar";
              else if (opsi === selected) cls += " salah";
            }

            return (
              <button
                key={i}
                className={cls}
                onClick={() => handleJawab(opsi)}
              >
                {opsi}
              </button>
            );
          })}
        </div>

        {/* PENJELASAN */}
        {selected && (
          <p className="penjelasan">
            {selected === soal.jawaban ? "✅ Benar! " : "❌ Salah! "}
            {soal.penjelasan}
          </p>
        )}

        {/* NEXT */}
        {showNext && (
          <button className="btn-next" onClick={handleNext}>
            ➡️ Soal Berikutnya
          </button>
        )}
      </div>

      {/* SKOR */}
      <div className="skor">Skor: {skor}</div>

    </div>
  );
}

export default BerlatihSudut;