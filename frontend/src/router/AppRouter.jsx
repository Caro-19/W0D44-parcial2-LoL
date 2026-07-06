import { Routes, Route } from "react-router-dom";

import AdminRoute from "../components/AdminRoute";
import ProtectedRoute from "../components/ProtectedRoute";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Champions from "../pages/Champions";
import ChampionDetail from "../pages/ChampionDetail";
import MisComentarios from "../pages/MisComentarios";
import Admin from "../pages/Admin";
import NotFound from "../pages/NotFound";

const AppRouter = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/champions" element={<Champions />} />
      <Route path="/champions/:id" element={<ChampionDetail />} />

      {/* Ruta para usuarios logueados */}
      <Route
        path="/mis-comentarios"
        element={
          <ProtectedRoute>
            <MisComentarios />
          </ProtectedRoute>
        }
      />

      {/* Ruta solo para administradores */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRouter;
