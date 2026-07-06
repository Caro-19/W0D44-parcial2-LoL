import { createContext, useContext, useState, useCallback } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

const leerUsuarioGuardado = () => {
  try {
    const raw = localStorage.getItem("usuario");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(leerUsuarioGuardado);
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const guardarSesion = useCallback((data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data.usuario));
    setToken(data.token);
    setUsuario(data.usuario);
  }, []);

  const login = useCallback(
    async (credenciales) => {
      const data = await authService.login(credenciales);
      guardarSesion(data);
      return data;
    },
    [guardarSesion]
  );

  const register = useCallback(
    async (datos) => {
      const data = await authService.register(datos);
      guardarSesion(data);
      return data;
    },
    [guardarSesion]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setToken(null);
    setUsuario(null);
  }, []);

  const value = {
    usuario,
    token,
    isAuthenticated: Boolean(token),
    isAdmin: usuario?.rol === "admin",
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de un <AuthProvider>");
  }
  return ctx;
};
