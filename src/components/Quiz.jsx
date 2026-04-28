import React, { useState } from "react";
import { ref, set } from "firebase/database";
import { db, auth } from "../firebase/config";

function Quiz() {
  const [question] = useState({
    text: "Berapakah luas persegi dengan panjang sisi 8 cm?",
    options: ["16 cm²", "32 cm²", "64 cm²", "128 cm²"],
    correctAnswer: "64 cm²",
    lesson: "Bangun Datar - Persegi"
  });

  const [selected, setSelected] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === question.correctAnswer) {
      setFeedback("✅ Benar! Jawaban kamu tepat.");
      setScore(score + 10);
    } else {
      setFeedback(`❌ Salah. Jawaban yang benar adalah ${question.correctAnswer}.`);
    }
  };

  const handleSaveProgress = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Silakan login terlebih dahulu sebelum menyimpan progres.");
      return;
    }

    try {
      await set(ref(db, "progress/" + user.uid), {
        score: score,
        lastLesson: question.lesson,
      });
      alert("Progres belajar berhasil disimpan ke Firebase!");
    } catch (error) {
      alert("Gagal menyimpan progres: " + error.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2>{question.lesson}</h2>
      <p>{question.text}</p>
      <div style={styles.options}>
        {question.options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            style={{
              ...styles.button,
              backgroundColor:
                selected === opt
                  ? opt === question.correctAnswer
                    ? "#4CAF50" // hijau jika benar
                    : "#F44336" // merah jika salah
                  : "#1976d2",
            }}
          >
            {opt}
          </button>
        ))}
      </div>

      <p style={{ marginTop: "10px" }}>{feedback}</p>

      <button onClick={handleSaveProgress} style={styles.saveButton}>
        💾 Simpan Progres
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    textAlign: "center",
  },
  options: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "15px",
  },
  button: {
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  saveButton: {
    marginTop: "20px",
    padding: "10px 15px",
    borderRadius: "6px",
    backgroundColor: "#333",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Quiz;
