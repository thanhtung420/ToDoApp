import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null); // khởi tạo null để dễ debug

export function AuthProvider({ children }) {
  const [user, setUser] = useState(localStorage.getItem("user") || null);

  const login = (email) => {
    setUser(email);
    localStorage.setItem("user", email);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = { user, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook kèm kiểm tra: nếu dùng ngoài Provider sẽ ném lỗi rõ ràng
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === null) {
    throw new Error("useAuth must be used inside <AuthProvider>. Wrap your App with <AuthProvider> (main.jsx).");
  }
  return ctx;
}
