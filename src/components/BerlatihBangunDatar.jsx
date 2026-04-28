import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/BerlatihBangunDatar.css";

const soalBangunDatar = [

/* ================= C1 ================= */
{
id:1, level:"C1",
pertanyaan:"Bangun datar adalah bangun yang memiliki …",
opsi:["Volume","Panjang saja","Luas dan keliling","Tinggi"],
jawaban:"Luas dan keliling",
penjelasan:"Bangun datar memiliki luas dan keliling, tidak memiliki volume."
},
{
id:2, level:"C1",
pertanyaan:"Bangun datar dengan 4 sisi sama panjang adalah …",
opsi:["Persegi","Persegi panjang","Segitiga","Lingkaran"],
jawaban:"Persegi",
penjelasan:"Persegi memiliki 4 sisi sama panjang."
},
{
id:3, level:"C1",
pertanyaan:"Bangun datar yang memiliki 3 sisi adalah …",
opsi:["Segitiga","Persegi","Lingkaran","Trapesium"],
jawaban:"Segitiga",
penjelasan:"Segitiga memiliki 3 sisi."
},
{
id:4, level:"C1",
pertanyaan:"Bangun datar tanpa sudut adalah …",
opsi:["Lingkaran","Persegi","Segitiga","Jajar genjang"],
jawaban:"Lingkaran",
penjelasan:"Lingkaran tidak memiliki sudut."
},
{
id:5, level:"C1",
pertanyaan:"Rumus luas persegi adalah …",
opsi:["s × s","2(p+l)","½ × a × t","πr²"],
jawaban:"s × s",
penjelasan:"Luas persegi = sisi × sisi."
},

/* ================= C2 ================= */
{
id:6, level:"C2",
pertanyaan:"Persegi panjang memiliki berapa pasang sisi sejajar?",
opsi:["1","2","3","4"],
jawaban:"2",
penjelasan:"Persegi panjang memiliki 2 pasang sisi sejajar."
},
{
id:7, level:"C2",
pertanyaan:"Segitiga memiliki jumlah sudut sebesar …",
opsi:["90°","180°","270°","360°"],
jawaban:"180°",
penjelasan:"Jumlah sudut segitiga adalah 180°."
},
{
id:8, level:"C2",
pertanyaan:"Ciri-ciri persegi adalah …",
opsi:["Semua sisi sama panjang","2 sisi sama panjang","Tidak punya sudut","Semua sudut berbeda"],
jawaban:"Semua sisi sama panjang",
penjelasan:"Persegi memiliki 4 sisi sama panjang."
},
{
id:9, level:"C2",
pertanyaan:"Trapesium memiliki … pasang sisi sejajar",
opsi:["1","2","3","0"],
jawaban:"1",
penjelasan:"Trapesium memiliki 1 pasang sisi sejajar."
},
{
id:10, level:"C2",
pertanyaan:"Lingkaran memiliki … sisi",
opsi:["0","1","2","Tak hingga"],
jawaban:"1",
penjelasan:"Lingkaran memiliki satu sisi lengkung."
},

/* ================= C3 ================= */
{
id:11, level:"C3",
pertanyaan:"Persegi sisi 6 cm. Luasnya …",
opsi:["12","24","36","48"],
jawaban:"36",
penjelasan:"6 × 6 = 36."
},
{
id:12, level:"C3",
pertanyaan:"Persegi panjang p=8 l=4. Luasnya …",
opsi:["32","24","16","12"],
jawaban:"32",
penjelasan:"8 × 4 = 32."
},
{
id:13, level:"C3",
pertanyaan:"Segitiga alas 10 tinggi 6 luasnya …",
opsi:["30","60","16","20"],
jawaban:"30",
penjelasan:"½ × 10 × 6 = 30."
},
{
id:14, level:"C3",
pertanyaan:"Keliling persegi sisi 5 cm adalah …",
opsi:["10","15","20","25"],
jawaban:"20",
penjelasan:"4 × 5 = 20."
},
{
id:15, level:"C3",
pertanyaan:"Keliling persegi panjang p=7 l=3 adalah …",
opsi:["20","21","18","24"],
jawaban:"20",
penjelasan:"2(7+3)=20."
},

/* ================= C4 ================= */
{
id:16, level:"C4",
pertanyaan:"Bangun datar dengan 4 sisi dan semua sudut siku-siku adalah …",
opsi:["Persegi panjang","Segitiga","Lingkaran","Trapesium"],
jawaban:"Persegi panjang",
penjelasan:"Persegi panjang memiliki 4 sudut siku-siku."
},
{
id:17, level:"C4",
pertanyaan:"Persegi dan persegi panjang berbeda pada …",
opsi:["Jumlah sisi","Sudut","Panjang sisi","Jumlah sudut"],
jawaban:"Panjang sisi",
penjelasan:"Persegi semua sisi sama, persegi panjang tidak."
},
{
id:18, level:"C4",
pertanyaan:"Manakah yang memiliki luas terbesar?",
opsi:["Persegi sisi 4","Persegi sisi 5","Persegi sisi 3","Persegi sisi 2"],
jawaban:"Persegi sisi 5",
penjelasan:"5×5 = 25 paling besar."
},
{
id:19, level:"C4",
pertanyaan:"Bangun datar dengan satu pasang sisi sejajar adalah …",
opsi:["Trapesium","Persegi","Lingkaran","Segitiga"],
jawaban:"Trapesium",
penjelasan:"Trapesium memiliki satu pasang sisi sejajar."
},
{
id:20, level:"C4",
pertanyaan:"Bangun datar dengan dua pasang sisi sejajar adalah …",
opsi:["Persegi panjang","Segitiga","Lingkaran","Layang-layang"],
jawaban:"Persegi panjang",
penjelasan:"Memiliki 2 pasang sisi sejajar."
},

/* ================= C5 ================= */
{
id:21, level:"C5",
pertanyaan:"Apakah semua persegi adalah persegi panjang?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Persegi adalah persegi panjang khusus."
},
{
id:22, level:"C5",
pertanyaan:"Apakah semua persegi panjang adalah persegi?",
opsi:["Ya","Tidak"],
jawaban:"Tidak",
penjelasan:"Tidak semua sisi sama panjang."
},
{
id:23, level:"C5",
pertanyaan:"Apakah lingkaran memiliki sudut?",
opsi:["Ya","Tidak"],
jawaban:"Tidak",
penjelasan:"Lingkaran tidak memiliki sudut."
},
{
id:24, level:"C5",
pertanyaan:"Apakah segitiga selalu memiliki 3 sisi?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Definisi segitiga adalah 3 sisi."
},
{
id:25, level:"C5",
pertanyaan:"Apakah keliling persegi selalu 4 × sisi?",
opsi:["Ya","Tidak"],
jawaban:"Ya",
penjelasan:"Itu adalah rumus keliling persegi."
}

];

function BerlatihBangunDatar() {

  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [skor, setSkor] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(15);
  const [showNext, setShowNext] = useState(false);

  const soal = soalBangunDatar[index];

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
    if (index + 1 < soalBangunDatar.length) {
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

    const newData = {
      nama: "Siswa",
      kategori: "Bangun Datar",
      nilai: Math.round((skor / soalBangunDatar.length) * 100),
      tanggal: new Date().toLocaleDateString("id-ID")
    };

    data.push(newData);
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
          style={{ width: `${((index+1)/soalBangunDatar.length)*100}%` }}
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

export default BerlatihBangunDatar;