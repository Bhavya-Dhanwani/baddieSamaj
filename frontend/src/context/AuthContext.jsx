"use client";

import { createContext, useContext, useState } from "react";

const USER_STORAGE_KEY = "baddie-samaj-user";
const LOGIN_STORAGE_KEY = "baddie-samaj-login";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => {
    if (typeof window === "undefined") return null;
    const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch {
      window.localStorage.removeItem(USER_STORAGE_KEY);
      window.localStorage.removeItem(LOGIN_STORAGE_KEY);
      return null;
    }
  });

  function setUser(nextUser) {
    setUserState(nextUser);

    if (nextUser) {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      window.localStorage.setItem(LOGIN_STORAGE_KEY, "approved");
      return;
    }

    window.localStorage.removeItem(USER_STORAGE_KEY);
    window.localStorage.removeItem(LOGIN_STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return value;
}
