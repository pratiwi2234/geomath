import React, { createContext, useContext, useState, useEffect } from "react";

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("studentsData");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("studentsData", JSON.stringify(students));
  }, [students]);

  const addStudentIfNotExist = (username, kelas) => {
    const exist = students.find((s) => s.username === username);
    if (!exist) {
      setStudents([
        ...students,
        {
          username,
          kelas,
          nilai: 0,
          level: "Pemula Geometri 📘",
        },
      ]);
    }
  };

  const updateNilai = (username, nilaiBaru) => {
    const updated = students.map((s) => {
      if (s.username === username) {
        return {
          ...s,
          nilai: nilaiBaru,
          level: getLevel(nilaiBaru),
        };
      }
      return s;
    });
    setStudents(updated);
  };

  const getLevel = (nilai) => {
    if (nilai >= 90) return "Master Geometri 🏆";
    if (nilai >= 80) return "Ahli Bangun Ruang ⭐";
    if (nilai >= 70) return "Pejuang Sudut 📐";
    return "Pemula Geometri 📘";
  };

  return (
    <StudentContext.Provider
      value={{ students, addStudentIfNotExist, updateNilai }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}