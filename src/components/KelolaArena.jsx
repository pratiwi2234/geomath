import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/KelolaArena.css";

function KelolaArena() {
  const navigate = useNavigate();

  const [kuisList, setKuisList] = useState([]);
  const [form, setForm] = useState({
    judul: "",
    kelas: "5",
    soal: []
  });

  const [currentSoal, setCurrentSoal] = useState({
    pertanyaan: "",
    opsi: ["", "", "", ""],
    jawaban: "",
    penjelasan: ""
  });

  const [editId, setEditId] = useState(null);

  // LOAD DATA
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("kuisGuru")) || [];
    setKuisList(data);
  }, []);

  // TAMBAH SOAL
  const tambahSoal = () => {
    if (!currentSoal.pertanyaan) return;

    setForm({
      ...form,
      soal: [...form.soal, currentSoal]
    });

    setCurrentSoal({
      pertanyaan: "",
      opsi: ["", "", "", ""],
      jawaban: "",
      penjelasan: ""
    });
  };

  // SIMPAN KUIS
  const simpanKuis = () => {
    if (!form.judul || form.soal.length === 0) return;

    let data = JSON.parse(localStorage.getItem("kuisGuru")) || [];

    if (editId) {
      data = data.map(k =>
        k.id === editId ? { ...form, id: editId } : k
      );
    } else {
      data.push({
        ...form,
        id: Date.now()
      });
    }

    localStorage.setItem("kuisGuru", JSON.stringify(data));
    setKuisList(data);

    // reset
    setForm({ judul: "", kelas: "5", soal: [] });
    setEditId(null);
  };

  // EDIT
  const handleEdit = (kuis) => {
    setForm(kuis);
    setEditId(kuis.id);
  };

  // HAPUS
  const handleDelete = (id) => {
    const data = kuisList.filter(k => k.id !== id);
    setKuisList(data);
    localStorage.setItem("kuisGuru", JSON.stringify(data));
  };

  return (
    <div className="kelola-container">

      {/* 🔙 BACK */}
      <div className="top-bar">
        <button className="btn-back" onClick={() => navigate("/dashboard/guru")}>
          ⬅️ Dashboard Guru
        </button>
      </div>

      <h1>⚔️ Kelola Arena & Kuis</h1>

      {/* FORM */}
      <div className="form-box">

        <input
          type="text"
          placeholder="Judul Kuis"
          value={form.judul}
          onChange={(e) => setForm({ ...form, judul: e.target.value })}
        />

        {/* PILIH KELAS */}
        <select
          value={form.kelas}
          onChange={(e) => setForm({ ...form, kelas: e.target.value })}
        >
          <option value="5">Kelas 5</option>
          <option value="6">Kelas 6</option>
        </select>

        <h3>Tambah Soal</h3>

        <input
          type="text"
          placeholder="Pertanyaan"
          value={currentSoal.pertanyaan}
          onChange={(e) => setCurrentSoal({ ...currentSoal, pertanyaan: e.target.value })}
        />

        {currentSoal.opsi.map((opsi, i) => (
          <input
            key={i}
            type="text"
            placeholder={`Opsi ${i + 1}`}
            value={opsi}
            onChange={(e) => {
              const newOpsi = [...currentSoal.opsi];
              newOpsi[i] = e.target.value;
              setCurrentSoal({ ...currentSoal, opsi: newOpsi });
            }}
          />
        ))}

        <input
          type="text"
          placeholder="Jawaban Benar"
          value={currentSoal.jawaban}
          onChange={(e) => setCurrentSoal({ ...currentSoal, jawaban: e.target.value })}
        />

        <input
          type="text"
          placeholder="Penjelasan"
          value={currentSoal.penjelasan}
          onChange={(e) => setCurrentSoal({ ...currentSoal, penjelasan: e.target.value })}
        />

        <button onClick={tambahSoal}>➕ Tambah Soal</button>

        <p>Total Soal: {form.soal.length}</p>

        <button onClick={simpanKuis}>
          💾 {editId ? "Update Kuis" : "Simpan Kuis"}
        </button>
      </div>

      {/* LIST KUIS */}
      <div className="kuis-list">
        <h2>📚 Kuis Tersimpan</h2>

        {kuisList.map((k) => (
          <div key={k.id} className="kuis-card">
            <h3>{k.judul}</h3>
            <p>Kelas {k.kelas}</p>
            <p>{k.soal.length} Soal</p>

            <button onClick={() => handleEdit(k)}>✏️ Edit</button>
            <button onClick={() => handleDelete(k.id)}>🗑️ Hapus</button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default KelolaArena;