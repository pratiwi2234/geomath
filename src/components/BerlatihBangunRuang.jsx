import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/BerlatihBangunRuang.css";

const soalRuang = [

/* ================= C1 (Mengingat) ================= */
{
id:1, level:"C1",
pertanyaan:"Bangun ruang adalah bangun yang memiliki …",
opsi:["Luas saja","Volume saja","Ruang/isi","Garis saja"],
jawaban:"Ruang/isi",
penjelasan:"Bangun ruang memiliki volume (isi)."
},
{
id:2, level:"C1",
pertanyaan:"Kubus memiliki berapa sisi?",
opsi:["4","6","8","12"],
jawaban:"6",
penjelasan:"Kubus memiliki 6 sisi."
},
{
id:3, level:"C1",
pertanyaan:"Balok memiliki bentuk sisi berupa …",
opsi:["Lingkaran","Segitiga","Persegi panjang","Oval"],
jawaban:"Persegi panjang",
penjelasan:"Sisi balok berbentuk persegi panjang."
},
{
id:4, level:"C1",
pertanyaan:"Bangun ruang yang memiliki alas lingkaran adalah …",
opsi:["Kubus","Balok","Tabung","Limas"],
jawaban:"Tabung",
penjelasan:"Tabung memiliki alas berbentuk lingkaran."
},
{
id:5, level:"C1",
pertanyaan:"Contoh benda berbentuk kubus adalah …",
opsi:["Kaleng","Dadu","Botol","Kerucut"],
jawaban:"Dadu",
penjelasan:"Dadu berbentuk kubus."
},

/* ================= C2 (Memahami) ================= */
{
id:6, level:"C2",
pertanyaan:"Kubus memiliki semua rusuk …",
opsi:["Berbeda","Sama panjang","Pendek","Tidak beraturan"],
jawaban:"Sama panjang",
penjelasan:"Semua rusuk kubus sama panjang."
},
{
id:7, level:"C2",
pertanyaan:"Balok berbeda dengan kubus karena …",
opsi:["Jumlah sisi","Rusuk berbeda panjang","Tidak punya volume","Tidak punya sisi"],
jawaban:"Rusuk berbeda panjang",
penjelasan:"Balok tidak semua rusuk sama panjang."
},
{
id:8, level:"C2",
pertanyaan:"Bangun ruang yang memiliki satu titik puncak adalah …",
opsi:["Tabung","Kubus","Kerucut","Balok"],
jawaban:"Kerucut",
penjelasan:"Kerucut memiliki satu titik puncak."
},
{
id:9, level:"C2",
pertanyaan:"Jaring-jaring kubus terdiri dari …",
opsi:["6 persegi","4 persegi","8 persegi","2 persegi"],
jawaban:"6 persegi",
penjelasan:"Jaring-jaring kubus terdiri dari 6 persegi."
},
{
id:10, level:"C2",
pertanyaan:"Tabung tidak memiliki …",
opsi:["Sisi","Rusuk","Volume","Alas"],
jawaban:"Rusuk",
penjelasan:"Tabung tidak memiliki rusuk."
},

/* ================= C3 (Menerapkan) ================= */
{
id:11, level:"C3",
pertanyaan:"Volume kubus sisi 4 cm adalah …",
opsi:["16","32","64","48"],
jawaban:"64",
penjelasan:"4×4×4 = 64 cm³"
},
{
id:12, level:"C3",
pertanyaan:"Volume balok 5×2×3 adalah …",
opsi:["30","20","15","25"],
jawaban:"30",
penjelasan:"5×2×3 = 30"
},
{
id:13, level:"C3",
pertanyaan:"Luas permukaan kubus sisi 3 cm adalah …",
opsi:["18","27","54","36"],
jawaban:"54",
penjelasan:"6×3² = 54"
},
{
id:14, level:"C3",
pertanyaan:"Volume tabung (r=7, t=10) adalah …",
opsi:["1540","1400","490","770"],
jawaban:"1540",
penjelasan:"πr²t = 22/7×49×10 = 1540"
},
{
id:15, level:"C3",
pertanyaan:"Volume kerucut (r=7, t=9) adalah …",
opsi:["462","924","308","154"],
jawaban:"462",
penjelasan:"1/3 × π × r² × t"
},

/* ================= C4 (Analisis) ================= */
{
id:16, level:"C4",
pertanyaan:"Bangun dengan 6 sisi dan semua sama adalah …",
opsi:["Balok","Kubus","Limas","Tabung"],
jawaban:"Kubus",
penjelasan:"Kubus memiliki 6 sisi sama."
},
{
id:17, level:"C4",
pertanyaan:"Mana yang volumenya lebih besar?",
opsi:["Kubus 3 cm","Kubus 4 cm","Sama","Tidak tahu"],
jawaban:"Kubus 4 cm",
penjelasan:"4³ > 3³"
},
{
id:18, level:"C4",
pertanyaan:"Bangun tanpa titik sudut adalah …",
opsi:["Kubus","Balok","Tabung","Limas"],
jawaban:"Tabung",
penjelasan:"Tabung tidak memiliki titik sudut."
},
{
id:19, level:"C4",
pertanyaan:"Bangun ruang dengan alas segitiga adalah …",
opsi:["Limas segitiga","Kubus","Balok","Tabung"],
jawaban:"Limas segitiga",
penjelasan:"Alasnya segitiga."
},
{
id:20, level:"C4",
pertanyaan:"Balok memiliki berapa rusuk?",
opsi:["8","12","6","4"],
jawaban:"12",
penjelasan:"Balok memiliki 12 rusuk."
},

/* ================= C5 (Evaluasi) ================= */
{
id:21, level:"C5",
pertanyaan:"Apakah kubus memiliki 12 rusuk?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Kubus memiliki 12 rusuk."
},
{
id:22, level:"C5",
pertanyaan:"Apakah tabung memiliki titik sudut?",
opsi:["Ya","Tidak"],
jawaban:"Tidak",
penjelasan:"Tabung tidak punya titik sudut."
},
{
id:23, level:"C5",
pertanyaan:"Apakah semua balok adalah kubus?",
opsi:["Ya","Tidak"],
jawaban:"Tidak",
penjelasan:"Kubus adalah balok khusus."
},
{
id:24, level:"C5",
pertanyaan:"Apakah volume kubus dihitung s×s×s?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Rumus volume kubus adalah s³."
},
{
id:25, level:"C5",
pertanyaan:"Apakah jaring-jaring kubus bisa lebih dari satu bentuk?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Ada banyak variasi jaring-jaring kubus."
}

];

function BerlatihBangunRuang() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [skor, setSkor] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(15);
  const [showNext, setShowNext] = useState(false);

  const soal = soalRuang[index];

  useEffect(() => {
    if (timer === 0) handleNext();

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleJawab = (opsi) => {
    if (selected) return;

    setSelected(opsi);

    if (opsi === soal.jawaban) {
      setSkor(prev => prev + 1);
    }

    setShowNext(true);
  };

  const handleNext = () => {
    if (index + 1 < soalRuang.length) {
      setIndex(prev => prev + 1);
      setSelected(null);
      setTimer(15);
      setShowNext(false);
    } else {
      simpanLeaderboard();
      navigate("/leaderboard");
    }
  };

  const simpanLeaderboard = () => {
    const data = JSON.parse(localStorage.getItem("leaderboard")) || [];

    data.push({
      nama: "Siswa",
      kategori: "Bangun Ruang",
      nilai: Math.round((skor / soalRuang.length) * 100),
      tanggal: new Date().toLocaleDateString("id-ID")
    });

    localStorage.setItem("leaderboard", JSON.stringify(data));
  };

  return (
    <div className="game-container">

      <button className="btn-back" onClick={() => navigate("/arena")}>
        ⬅️ Kembali
      </button>

      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${((index+1)/soalRuang.length)*100}%` }}
        />
      </div>

      <div className="timer">⏱️ {timer}s</div>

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

        {selected && (
          <p className="penjelasan">
            {selected === soal.jawaban ? "✅ Benar! " : "❌ Salah! "}
            {soal.penjelasan}
          </p>
        )}

        {showNext && (
          <button className="btn-next" onClick={handleNext}>
            ➡️ Soal Berikutnya
          </button>
        )}
      </div>

      <div className="skor">Skor: {skor}</div>

    </div>
  );
}

export default BerlatihBangunRuang;