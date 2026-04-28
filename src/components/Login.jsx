import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStudents } from "../context/StudentContext";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addStudentIfNotExist } = useStudents();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // ✨ Animasi sparkle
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

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userFound = users.find(
      (user) => user.email === email && user.password === password
    );

    if (userFound) {
      // ✅ WAJIB: Simpan currentUser agar halaman profil & materi bisa membaca
      localStorage.setItem(
        "currentUser",
        JSON.stringify(userFound)
      );

      // ✅ Simpan ke AuthContext
      login({
        ...userFound,
        progres: userFound.progres || {},
      });

      // ✅ Jika siswa → tambahkan ke StudentContext
      if (userFound.role === "siswa") {
        addStudentIfNotExist(
          userFound.nama,
          userFound.kelas || "5"
        );

        navigate("/dashboard/siswa");
      }

      // ✅ Jika guru
      else if (userFound.role === "guru") {
        navigate("/dashboard/guru");
      }
    } else {
      setError("Email atau password salah. Silakan coba lagi.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">🔐 Masuk ke GeoMath</h1>
        <p>Selamat datang kembali! Ayo lanjutkan belajar ✨</p>

        <form onSubmit={handleLogin}>
          {/* EMAIL */}
          <input
            type="email"
            placeholder="Masukkan Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan Password"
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

          {/* ERROR MESSAGE */}
          {error && <div className="login-error">{error}</div>}

          {/* BUTTON */}
          <button type="submit" className="login-button">
            Masuk
          </button>
        </form>

        <div className="login-footer">
          Belum punya akun?{" "}
          <span
            style={{ cursor: "pointer", color: "#007bff" }}
            onClick={() => navigate("/register")}
          >
            Daftar Sekarang
          </span>
        </div>
      </div>

      <footer className="login-credit">
        © 2026 GeoMath 🌈
      </footer>
    </div>
  );
}

export default Login;