import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/GeometriKelas5.css";

const soal = [

  // ===== C1 (Pengetahuan) =====
  { id: 1, pertanyaan: "Bangun datar adalah bangun yang memiliki...", opsi: ["Volume", "Luas", "Isi", "Berat"], jawaban: "Luas", penjelasan: "Bangun datar hanya memiliki luas." },
  { id: 2, pertanyaan: "Persegi memiliki sisi sebanyak...", opsi: ["3", "4", "5", "6"], jawaban: "4", penjelasan: "Persegi memiliki 4 sisi sama panjang." },
  { id: 3, pertanyaan: "Sudut 90° disebut...", opsi: ["Lancip", "Tumpul", "Siku-siku", "Refleks"], jawaban: "Siku-siku", penjelasan: "Sudut siku-siku besarnya 90°." },
  { id: 4, pertanyaan: "Bangun datar berbentuk lingkaran memiliki...", opsi: ["Sisi lurus", "Sudut", "Sisi lengkung", "Titik sudut"], jawaban: "Sisi lengkung", penjelasan: "Lingkaran memiliki sisi lengkung." },
  { id: 5, pertanyaan: "Sudut kurang dari 90° disebut...", opsi: ["Lancip", "Tumpul", "Refleks", "Lurus"], jawaban: "Lancip", penjelasan: "Sudut < 90° adalah sudut lancip." },

  // ===== C2 (Pemahaman) =====
  { id: 6, pertanyaan: "Persegi dan persegi panjang sama-sama memiliki...", opsi: ["Semua sisi sama", "4 sisi", "Sudut berbeda", "Tidak punya sudut"], jawaban: "4 sisi", penjelasan: "Keduanya memiliki 4 sisi." },
  { id: 7, pertanyaan: "Sudut tumpul adalah sudut yang besarnya...", opsi: ["<90°", "=90°", ">90°", "=180°"], jawaban: ">90°", penjelasan: "Sudut tumpul lebih dari 90°." },
  { id: 8, pertanyaan: "Keliling persegi adalah...", opsi: ["s × s", "4 × s", "2 × s", "s + s"], jawaban: "4 × s", penjelasan: "Keliling = 4 × sisi." },
  { id: 9, pertanyaan: "Segitiga memiliki jumlah sudut...", opsi: ["90°", "180°", "270°", "360°"], jawaban: "180°", penjelasan: "Jumlah sudut segitiga 180°." },
  { id: 10, pertanyaan: "Persegi panjang memiliki sisi berhadapan yang...", opsi: ["Berbeda", "Sama panjang", "Melengkung", "Tidak sejajar"], jawaban: "Sama panjang", penjelasan: "Sisi berhadapan sama panjang." },

  // ===== C3 (Aplikasi) =====
  { id: 11, pertanyaan: "Keliling persegi sisi 6 cm adalah...", opsi: ["12", "18", "24", "30"], jawaban: "24", penjelasan: "4 × 6 = 24." },
  { id: 12, pertanyaan: "Luas persegi sisi 5 cm adalah...", opsi: ["10", "15", "20", "25"], jawaban: "25", penjelasan: "5 × 5 = 25." },
  { id: 13, pertanyaan: "Keliling persegi panjang p=8 l=4 adalah...", opsi: ["20", "24", "28", "32"], jawaban: "24", penjelasan: "2(8+4)=24." },
  { id: 14, pertanyaan: "Sudut yang lebih besar dari 90° tapi kurang dari 180° adalah...", opsi: ["Lancip", "Tumpul", "Siku-siku", "Refleks"], jawaban: "Tumpul", penjelasan: "Itu definisi sudut tumpul." },
  { id: 15, pertanyaan: "Jika sebuah persegi memiliki sisi 10 cm, luasnya adalah...", opsi: ["20", "50", "100", "200"], jawaban: "100", penjelasan: "10 × 10 = 100." },

  // ===== C4 (Analisis) =====
  { id: 16, pertanyaan: "Bangun datar yang memiliki 4 sisi sama panjang dan sudut siku-siku adalah...", opsi: ["Persegi", "Persegi panjang", "Trapesium", "Jajar genjang"], jawaban: "Persegi", penjelasan: "Ciri persegi." },
  { id: 17, pertanyaan: "Bangun dengan satu pasang sisi sejajar adalah...", opsi: ["Persegi", "Trapesium", "Lingkaran", "Segitiga"], jawaban: "Trapesium", penjelasan: "Trapesium punya satu pasang sisi sejajar." },
  { id: 18, pertanyaan: "Mana yang termasuk sudut lancip?", opsi: ["30°", "90°", "120°", "180°"], jawaban: "30°", penjelasan: "Kurang dari 90°." },
  { id: 19, pertanyaan: "Bangun yang tidak memiliki sudut adalah...", opsi: ["Persegi", "Segitiga", "Lingkaran", "Trapesium"], jawaban: "Lingkaran", penjelasan: "Lingkaran tidak punya sudut." },
  { id: 20, pertanyaan: "Jika dua sisi sejajar dan dua sisi lainnya tidak, bangun itu adalah...", opsi: ["Persegi", "Trapesium", "Lingkaran", "Segitiga"], jawaban: "Trapesium", penjelasan: "Definisi trapesium." },

  // ===== C5 (Evaluasi) =====
  { id: 21, pertanyaan: "Apakah semua persegi adalah persegi panjang?", opsi: ["Ya", "Tidak"], jawaban: "Ya", penjelasan: "Persegi adalah persegi panjang khusus." },
  { id: 22, pertanyaan: "Apakah semua lingkaran memiliki sudut?", opsi: ["Ya", "Tidak"], jawaban: "Tidak", penjelasan: "Lingkaran tidak punya sudut." },
  { id: 23, pertanyaan: "Apakah keliling persegi selalu lebih besar dari luasnya?", opsi: ["Ya", "Tidak"], jawaban: "Tidak", penjelasan: "Tergantung nilai sisi." },
  { id: 24, pertanyaan: "Apakah sudut 180° termasuk sudut lurus?", opsi: ["Ya", "Tidak"], jawaban: "Ya", penjelasan: "Sudut lurus = 180°." },
  { id: 25, pertanyaan: "Apakah semua segitiga memiliki 3 sisi?", opsi: ["Ya", "Tidak"], jawaban: "Ya", penjelasan: "Segitiga selalu 3 sisi." }

];

function GeometriKelas5() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [index, setIndex] = useState(0);
  const [jawaban, setJawaban] = useState(null);
  const [skor, setSkor] = useState(0);
  const [selesai, setSelesai] = useState(false);

  const soalAktif = soal[index];

  const pilihJawaban = (opsi) => {
    if (jawaban) return;

    const benar = opsi === soalAktif.jawaban;

    setJawaban({ opsi, benar });

    if (benar) setSkor((s) => s + 1);
  };

  const next = () => {
    setJawaban(null);

    if (index + 1 < soal.length) {
      setIndex(index + 1);
    } else {
      selesaiKuis();
    }
  };

  const simpanLeaderboard = (nilaiAkhir) => {
    const data = JSON.parse(localStorage.getItem("leaderboard")) || [];

    data.push({
      nama: user?.username || "Siswa",
      kategori: "Kelas 5",
      nilai: nilaiAkhir,
      tanggal: new Date().toLocaleDateString("id-ID"),
    });

    localStorage.setItem("leaderboard", JSON.stringify(data));
  };

  const selesaiKuis = () => {
    const nilai = Math.round((skor / soal.length) * 100);
    simpanLeaderboard(nilai);
    setSelesai(true);
  };

  if (selesai) {
    return (
      <div className="quiz-container">
        <h1>🎉 Kuis Selesai</h1>
        <h2>Skor: {skor} / {soal.length}</h2>

        <button onClick={() => navigate("/leaderboard")}>
          🏆 Lihat Leaderboard
        </button>

        <button onClick={() => navigate("/arena")}>
          🔙 Kembali ke Arena
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">

      <h2>Soal {index + 1} / {soal.length}</h2>

      <h3>{soalAktif.pertanyaan}</h3>

      <div className="opsi-container">
        {soalAktif.opsi.map((o, i) => {
          let cls = "opsi";

          if (jawaban) {
            if (o === soalAktif.jawaban) cls += " benar";
            else if (o === jawaban.opsi) cls += " salah";
          }

          return (
            <button key={i} className={cls} onClick={() => pilihJawaban(o)}>
              {o}
            </button>
          );
        })}
      </div>

      {jawaban && (
        <>
          <p>{jawaban.benar ? "✅ Benar" : "❌ Salah"}</p>
          <p>{soalAktif.penjelasan}</p>

          <button onClick={next}>Next</button>
        </>
      )}

    </div>
  );
}

export default GeometriKelas5;