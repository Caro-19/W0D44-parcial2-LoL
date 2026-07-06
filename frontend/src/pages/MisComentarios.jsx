import { useEffect, useState } from "react";
import comentarioService from "../services/comentarioService";
import CommentList from "../components/comments/CommentList";
import Loader from "../components/common/Loader";

const MisComentarios = () => {
  const [comentarios, setComentarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await comentarioService.misComentarios();
        setComentarios(data);
      } catch (err) {
        setError(err.mensaje || "No se pudieron cargar tus comentarios");
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const handleUpdate = async (id, datos) => {
    const actualizado = await comentarioService.actualizar(id, datos);
    setComentarios((prev) => prev.map((c) => (c._id === id ? { ...actualizado, champion: c.champion } : c)));
  };

  const handleDelete = async (id) => {
    await comentarioService.eliminar(id);
    setComentarios((prev) => prev.filter((c) => c._id !== id));
  };

  const handleLike = async (id) => {
    const actualizado = await comentarioService.darMeGusta(id);
    setComentarios((prev) => prev.map((c) => (c._id === id ? { ...actualizado, champion: c.champion } : c)));
  };

  const handleDislike = async (id) => {
    const actualizado = await comentarioService.darNoMeGusta(id);
    setComentarios((prev) => prev.map((c) => (c._id === id ? { ...actualizado, champion: c.champion } : c)));
  };

  if (cargando) return <Loader label="Cargando tus comentarios..." />;

  return (
    <div className="container py-4">
      <span className="eyebrow d-block">Tu cuenta</span>
      <h1 className="mb-4">Mis comentarios</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && (
        <CommentList
          comentarios={comentarios}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onLike={handleLike}
          onDislike={handleDislike}
          mostrarChampion
        />
      )}
    </div>
  );
};

export default MisComentarios;
