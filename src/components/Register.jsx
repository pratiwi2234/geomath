import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Register() {
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kelas, setKelas] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("siswa");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🌟 Efek sparkle
  useEffect(() => {
    const container = document.querySelector(".login-container");
    if (!container) return;

    for (let i = 0; i < 25; i++) {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.animationDelay = `${Math.random() * 3}s`;
      container.appendChild(sparkle);
    }
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }

    if (role === "siswa" && !kelas) {
      setError("Silakan pilih kelas terlebih dahulu.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      setError("Email ini sudah digunakan, silakan gunakan email lain.");
      return;
    }

    const newUser = {
      nama,
      email,
      password,
      role,
      kelas: role === "siswa" ? kelas : null,
      progres: {}
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setSuccess("Akun berhasil dibuat! Silakan login untuk melanjutkan.");

    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">🧮 Daftar Akun GeoMath</h1>
        <p>Buat akun baru dan mulai petualangan belajar geometri seru! 🌟</p>

        <form onSubmit={handleRegister}>

          {/* 👤 Nama */}
          <input
            type="text"
            placeholder="Masukkan Nama Lengkap"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />

          {/* 📧 Email */}
          <input
            type="email"
            placeholder="Masukkan Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* 🔑 Password */}
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Buat Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ paddingRight: "40px" }}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                fontSize: "1.2rem",
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* 🔒 Konfirmasi Password */}
          <input
            type="password"
            placeholder="Konfirmasi Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {/* 🎓 Role */}
          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setKelas("");
            }}
            required
            className="select-role"
          >
            <option value="siswa">👩‍🎓 Siswa</option>
            <option value="guru">👨‍🏫 Guru</option>
          </select>

          {/* 🏫 Pilih Kelas (Hanya Jika Siswa) */}
          {role === "siswa" && (
            <select
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              required
              className="select-role"
            >
              <option value="">Pilih Kelas</option>
              <option value="5">Kelas 5</option>
              <option value="6">Kelas 6</option>
            </select>
          )}

          {error && <div className="login-error">{error}</div>}
          {success && <div className="login-success">{success}</div>}

          <button type="submit" className="login-button">
            Daftar Sekarang
          </button>
        </form>

        <div className="login-footer">
          Sudah punya akun? <a href="/login">Masuk di sini</a>
        </div>
      </div>

      <footer className="login-credit">
        © 2026 GeoMath | Belajar Visual, Seru, dan Interaktif 🌈
      </footer>
    </div>
  );
}

export default Register;