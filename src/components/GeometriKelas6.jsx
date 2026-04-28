import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/GeometriKelas5.css";

/* ================= 25 SOAL ================= */
const soal = [

/* ===== C1 ===== */
{
  id: 1,
  pertanyaan: "Bangun ruang adalah bangun yang memiliki …",
  opsi: ["Garis saja", "Luas saja", "Volume dan ruang", "Titik saja"],
  jawaban: "Volume dan ruang",
  penjelasan: "Bangun ruang memiliki isi (volume)."
},
{
  id: 2,
  pertanyaan: "Contoh bangun ruang adalah …",
  opsi: ["Persegi", "Segitiga", "Kubus", "Lingkaran"],
  jawaban: "Kubus",
  penjelasan: "Kubus adalah bangun ruang."
},
{
  id: 3,
  pertanyaan: "Kubus memiliki … sisi",
  opsi: ["4", "6", "8", "12"],
  jawaban: "6",
  penjelasan: "Kubus memiliki 6 sisi."
},
{
  id: 4,
  pertanyaan: "Bangun ruang dengan alas lingkaran adalah …",
  opsi: ["Kubus", "Balok", "Tabung", "Prisma"],
  jawaban: "Tabung",
  penjelasan: "Tabung memiliki alas lingkaran."
},
{
  id: 5,
  pertanyaan: "Contoh benda berbentuk balok adalah …",
  opsi: ["Dadu", "Buku", "Bola", "Kerucut"],
  jawaban: "Buku",
  penjelasan: "Buku berbentuk balok."
},

/* ===== C2 ===== */
{
  id: 6,
  pertanyaan: "Perbedaan kubus dan balok adalah …",
  opsi: ["Jumlah sisi", "Rusuk", "Rusuk sama panjang", "Jumlah titik"],
  jawaban: "Rusuk sama panjang",
  penjelasan: "Kubus semua rusuk sama panjang."
},
{
  id: 7,
  pertanyaan: "Jaring-jaring kubus terdiri dari …",
  opsi: ["4", "5", "6", "8"],
  jawaban: "6",
  penjelasan: "Kubus memiliki 6 sisi."
},
{
  id: 8,
  pertanyaan: "Bangun ruang dengan satu titik puncak adalah …",
  opsi: ["Kubus", "Balok", "Kerucut", "Tabung"],
  jawaban: "Kerucut",
  penjelasan: "Kerucut memiliki satu titik puncak."
},
{
  id: 9,
  pertanyaan: "Luas permukaan adalah …",
  opsi: ["Isi bangun", "Jumlah sisi", "Jumlah seluruh permukaan", "Volume"],
  jawaban: "Jumlah seluruh permukaan",
  penjelasan: "Luas permukaan = total semua sisi."
},
{
  id: 10,
  pertanyaan: "Volume adalah …",
  opsi: ["Keliling", "Isi bangun", "Luas", "Tinggi"],
  jawaban: "Isi bangun",
  penjelasan: "Volume menunjukkan isi bangun."
},

/* ===== C3 ===== */
{
  id: 11,
  pertanyaan: "Volume kubus sisi 4 cm adalah …",
  opsi: ["16", "32", "64", "48"],
  jawaban: "64",
  penjelasan: "4×4×4 = 64"
},
{
  id: 12,
  pertanyaan: "Volume balok 5×3×2 adalah …",
  opsi: ["30", "20", "15", "25"],
  jawaban: "30",
  penjelasan: "5×3×2 = 30"
},
{
  id: 13,
  pertanyaan: "Luas permukaan kubus sisi 3 cm adalah …",
  opsi: ["18", "27", "54", "36"],
  jawaban: "54",
  penjelasan: "6 × 9 = 54"
},
{
  id: 14,
  pertanyaan: "Volume kubus sisi 2 cm adalah …",
  opsi: ["4", "6", "8", "12"],
  jawaban: "8",
  penjelasan: "2×2×2 = 8"
},
{
  id: 15,
  pertanyaan: "Volume balok 6×2×3 adalah …",
  opsi: ["36", "12", "18", "30"],
  jawaban: "36",
  penjelasan: "6×2×3 = 36"
},

/* ===== C4 ===== */
{
  id: 16,
  pertanyaan: "Bangun ruang tanpa titik sudut adalah …",
  opsi: ["Kubus", "Balok", "Bola", "Limas"],
  jawaban: "Bola",
  penjelasan: "Bola tidak memiliki titik sudut."
},
{
  id: 17,
  pertanyaan: "Bangun ruang dengan sisi persegi panjang adalah …",
  opsi: ["Kubus", "Balok", "Bola", "Kerucut"],
  jawaban: "Balok",
  penjelasan: "Balok memiliki sisi persegi panjang."
},
{
  id: 18,
  pertanyaan: "Jika semua rusuk sama maka bangun tersebut …",
  opsi: ["Balok", "Kubus", "Tabung", "Prisma"],
  jawaban: "Kubus",
  penjelasan: "Kubus semua rusuk sama."
},
{
  id: 19,
  pertanyaan: "Bangun ruang dengan 2 lingkaran adalah …",
  opsi: ["Kerucut", "Tabung", "Kubus", "Balok"],
  jawaban: "Tabung",
  penjelasan: "Tabung punya 2 lingkaran."
},
{
  id: 20,
  pertanyaan: "Bangun ruang yang memiliki titik puncak dan alas lingkaran adalah …",
  opsi: ["Kubus", "Kerucut", "Balok", "Tabung"],
  jawaban: "Kerucut",
  penjelasan: "Kerucut punya 1 puncak."
},

/* ===== C5 ===== */
{
  id: 21,
  pertanyaan: "Apakah semua kubus termasuk balok?",
  opsi: ["Ya", "Tidak"],
  jawaban: "Ya",
  penjelasan: "Kubus adalah balok khusus."
},
{
  id: 22,
  pertanyaan: "Apakah bola memiliki sisi datar?",
  opsi: ["Ya", "Tidak"],
  jawaban: "Tidak",
  penjelasan: "Bola hanya memiliki sisi lengkung."
},
{
  id: 23,
  pertanyaan: "Apakah balok memiliki semua rusuk sama panjang?",
  opsi: ["Ya", "Tidak"],
  jawaban: "Tidak",
  penjelasan: "Rusuk balok bisa berbeda."
},
{
  id: 24,
  pertanyaan: "Apakah tabung memiliki titik sudut?",
  opsi: ["Ya", "Tidak"],
  jawaban: "Tidak",
  penjelasan: "Tabung tidak punya sudut."
},
{
  id: 25,
  pertanyaan: "Apakah semua bangun ruang memiliki volume?",
  opsi: ["Ya", "Tidak"],
  jawaban: "Ya",
  penjelasan: "Semua bangun ruang memiliki isi."
}

];

/* ================= COMPONENT ================= */

function GeometriKelas6() {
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

  const simpanLeaderboard = (nilai) => {
    const data = JSON.parse(localStorage.getItem("leaderboard")) || [];

    data.push({
      nama: user?.username || "Siswa",
      kategori: "Kelas 6",
      nilai,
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
        <h1>🎉 Selesai</h1>
        <h2>Skor: {skor}</h2>

        <button onClick={() => navigate("/leaderboard")}>
          🏆 Leaderboard
        </button>

        <button onClick={() => navigate("/arena")}>
          🔙 Kembali
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">

      <h2>Soal {index + 1}</h2>
      <h3>{soalAktif.pertanyaan}</h3>

      {soalAktif.opsi.map((o, i) => (
        <button key={i} onClick={() => pilihJawaban(o)}>
          {o}
        </button>
      ))}

      {jawaban && (
        <>
          <p>{jawaban.benar ? "Benar" : "Salah"}</p>
          <button onClick={next}>Next</button>
        </>
      )}

    </div>
  );
}

export default GeometriKelas6;