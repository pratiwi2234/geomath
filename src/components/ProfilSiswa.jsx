import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css"; // tetap gunakan style lembut

function ProfilSiswa() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [previewFoto, setPreviewFoto] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser || currentUser.role !== "siswa") {
      navigate("/login");
    } else {
      setUser(currentUser);
      setPreviewFoto(currentUser.foto || null);
    }
  }, [navigate]);

  // 🔄 Upload Foto
  const handleUploadFoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const updatedUser = { ...user, foto: reader.result };

      localStorage.setItem("currentUser", JSON.stringify(updatedUser));

      // Update juga di daftar users
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = users.map((u) =>
        u.email === updatedUser.email ? updatedUser : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      setUser(updatedUser);
      setPreviewFoto(reader.result);
    };

    reader.readAsDataURL(file);
  };

  if (!user) {
    return <p style={{ textAlign: "center" }}>Memuat profil...</p>;
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">👩‍🎓 Profil Siswa</h1>

        {/* FOTO PROFIL */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          {previewFoto ? (
            <img
              src={previewFoto}
              alt="Foto Profil"
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "10px",
              }}
            />
          ) : (
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                backgroundColor: "#ddd",
                margin: "0 auto 10px",
              }}
            />
          )}

          <input type="file" onChange={handleUploadFoto} />
        </div>

        {/* DATA PROFIL */}
        <div className="profil-info">
          <p><b>Nama:</b> {user.nama}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Kelas:</b> {user.kelas}</p>
          <p><b>Peran:</b> Siswa 👩‍🎓</p>
        </div>

        <button
          className="login-button"
          onClick={() => navigate("/dashboard/siswa")}
        >
          🔙 Kembali ke Dashboard
        </button>
      </div>

      <footer className="login-credit">
        © 2026 GeoMath | Belajar Visual, Seru, dan Interaktif 🌈
      </footer>
    </div>
  );
}

export default ProfilSiswa;