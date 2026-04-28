import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // 🔥 Ambil user dari localStorage saat pertama kali load
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (data) => {
    const userData = {
      ...data,
      progres: data.progres || {}
    };

    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);

    const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];

    const idx = allUsers.findIndex(u => u.userId === userData.userId);

    if (idx === -1) {
      allUsers.push(userData);
    } else {
      allUsers[idx] = userData;
    }

    localStorage.setItem("allUsers", JSON.stringify(allUsers));
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateProgres = (materi, hasil) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      progres: {
        ...user.progres,
        [materi]: hasil,
      },
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    const allUsers =
      JSON.parse(localStorage.getItem("allUsers")) || [];

    const idx = allUsers.findIndex(u => u.userId === user.userId);

    if (idx !== -1) {
      allUsers[idx] = updatedUser;
      localStorage.setItem("allUsers", JSON.stringify(allUsers));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProgres }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
