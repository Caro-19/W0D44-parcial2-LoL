import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
});

// Adjunta el token JWT (si existe) a cada request saliente.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Normaliza el mensaje de error para que los componentes
// no tengan que lidiar con la forma de la respuesta del backend.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const mensaje =
      error.response?.data?.mensaje ||
      error.response?.data?.errores?.[0]?.mensaje ||
      "Ocurrió un error inesperado. Intentá nuevamente.";

    return Promise.reject({ ...error, mensaje });
  }
);

export default api;
