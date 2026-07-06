import { useState } from "react";
import RatingGems from "../RatingGems";
import { useAuth } from "../../context/AuthContext";
import "../../styles/CommentForm.css";

const CommentForm = ({ onSubmit, initialTexto = "", initialCalificacion = 5, submitLabel = "Publicar comentario", onCancel }) => {
  const { usuario } = useAuth();
  const [texto, setTexto] = useState(initialTexto);
  const [calificacion, setCalificacion] = useState(initialCalificacion);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (texto.trim().length < 3) {
      setError("El comentario debe tener al menos 3 caracteres");
      return;
    }

    setEnviando(true);
    try {
      await onSubmit({ texto: texto.trim(), calificacion });
      setTexto("");
      setCalificacion(5);
    } catch (err) {
      setError(err.mensaje || "No se pudo guardar el comentario");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="comment-form mb-4" onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger py-2">{error}</div>}

      <div className="comment-form-header">
        <span className="comment-form-avatar">{usuario?.nombre?.charAt(0).toUpperCase() || "?"}</span>
        <div className="comment-form-rating">
          <span className="eyebrow">Tu calificación</span>
          <RatingGems value={calificacion} onChange={setCalificacion} interactive />
        </div>
      </div>

      <textarea
        placeholder="¿Qué te parece este campeón?"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        maxLength={500}
        rows={3}
      />

      <div className="comment-form-footer">
        <span className="comment-form-counter">{texto.length}/500</span>

        <div className="comment-form-actions">
          {onCancel && (
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onCancel}>
              Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-gold btn-sm" disabled={enviando}>
            {enviando ? "Guardando..." : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
};

export default CommentForm;