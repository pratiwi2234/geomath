import React, { useState, useEffect } from "react";
import "../styles/ProfilGuru.css";

function ProfilGuru() {
  const [guru, setGuru] = useState({
    nama: "",
    email: "",
    foto: "",
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("profilGuru"));
    if (data) setGuru(data);
  }, []);

  const simpanProfil = () => {
    localStorage.setItem("profilGuru", JSON.stringify(guru));
    alert("Profil berhasil disimpan!");
  };

  const handleFoto = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
      setGuru({ ...guru, foto: reader.result });
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  return (
    <div className="container">
      <h1>👤 Profil Guru</h1>

      {guru.foto && (
        <img
          src={guru.foto}
          alt="Foto Guru"
          className="foto"
        />
      )}

      <input
        type="file"
        onChange={handleFoto}
      />

      <input
        type="text"
        placeholder="Nama"
        value={guru.nama}
        onChange={(e) =>
          setGuru({ ...guru, nama: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="Email"
        value={guru.email}
        onChange={(e) =>
          setGuru({ ...guru, email: e.target.value })
        }
      />

      <button onClick={simpanProfil}>
        Simpan Profil
      </button>
    </div>
  );
}

export default ProfilGuru;