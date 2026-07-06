import { useState } from "react";
import { Link } from "react-router-dom";
import RatingGems from "../RatingGems";
import CommentForm from "./CommentForm";
import { useAuth } from "../../context/AuthContext";
import "../../styles/CommentList.css";

const formatearFecha = (iso) =>
  new Date(iso).toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });

const IconThumbUp = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zm0 0 4.5-8a2 2 0 0 1 2 2v4h5.2a2 2 0 0 1 1.97 2.34l-1.2 7A2 2 0 0 1 17.5 20H9a2 2 0 0 1-2-2" />
  </svg>
);

const IconThumbDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 13V4h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1zm0 0-4.5 8a2 2 0 0 1-2-2v-4H5.3a2 2 0 0 1-1.97-2.34l1.2-7A2 2 0 0 1 6.5 4H15a2 2 0 0 1 2 2" />
  </svg>
);

const CommentList = ({ comentarios, onUpdate, onDelete, onLike, onDislike, mostrarChampion = false }) => {
  const { usuario, isAdmin } = useAuth();
  const [editandoId, setEditandoId] = useState(null);

  if (comentarios.length === 0) {
    return (
      <div className="comment-list-empty">
        <p className="mb-0">Todavía no hay comentarios. ¡Sé el primero en opinar!</p>
      </div>
    );
  }

  return (
    <ul className="comment-list">
      {comentarios.map((c) => {
        const esDueño = usuario && c.usuario?._id === usuario.id;
        const puedeBorrar = esDueño || isAdmin;

        // Si el id del usuario logueado está en el array likes/dislikes
        // de este comentario, ya votó -> pintamos el botón como "activo".
        const yaDioMeGusta = usuario && c.likes?.some((idUsuario) => idUsuario === usuario.id);
        const yaDioNoMeGusta = usuario && c.dislikes?.some((idUsuario) => idUsuario === usuario.id);
        const nombreAutor = c.usuario?.nombre || "Invocador";

        return (
          <li key={c._id} className="comment-item">
            {editandoId === c._id ? (
              <CommentForm
                initialTexto={c.texto}
                initialCalificacion={c.calificacion}
                submitLabel="Guardar cambios"
                onCancel={() => setEditandoId(null)}
                onSubmit={async (datos) => {
                  await onUpdate(c._id, datos);
                  setEditandoId(null);
                }}
              />
            ) : (
              <>
                {mostrarChampion && c.champion && (
                  <Link to={`/champions/${c.champion._id}`} className="comment-item-champion-link">
                    {c.champion.nombre}
                  </Link>
                )}
                <div className="comment-item-header">
                  <div className="comment-item-who">
                    <span className="comment-item-avatar">{nombreAutor.charAt(0).toUpperCase()}</span>
                    <div>
                      <span className="comment-item-author">
                        {nombreAutor}
                        {c.usuario?.rol === "admin" && <span className="comment-item-admin-badge">admin</span>}
                      </span>
                      <span className="comment-item-date">{formatearFecha(c.createdAt)}</span>
                    </div>
                  </div>
                  <RatingGems value={c.calificacion} />
                </div>

                <p className="comment-item-text">{c.texto}</p>

                <div className="comment-item-actions">
                  <button
                    type="button"
                    className={`btn-vote ${yaDioMeGusta ? "btn-vote-active" : ""}`}
                    onClick={() => onLike(c._id)}
                    disabled={!usuario}
                    title={usuario ? "Me gusta" : "Iniciá sesión para votar"}
                  >
                    <IconThumbUp />
                    {c.likes?.length || 0}
                  </button>

                  <button
                    type="button"
                    className={`btn-vote ${yaDioNoMeGusta ? "btn-vote-active-negative" : ""}`}
                    onClick={() => onDislike(c._id)}
                    disabled={!usuario}
                    title={usuario ? "No me gusta" : "Iniciá sesión para votar"}
                  >
                    <IconThumbDown />
                    {c.dislikes?.length || 0}
                  </button>

                  {esDueño && (
                    <button
                      type="button"
                      className="comment-item-link-action ms-auto"
                      onClick={() => setEditandoId(c._id)}
                    >
                      Editar
                    </button>
                  )}
                  {puedeBorrar && (
                    <button
                      type="button"
                      className={`comment-item-link-action is-danger ${!esDueño ? "ms-auto" : ""}`}
                      onClick={() => onDelete(c._id)}
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default CommentList;