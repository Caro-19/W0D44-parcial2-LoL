import React, {useState, useEffect} from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import championService from "../services/championService";
import comentarioService from "../services/comentarioService";
import CommentList from "../components/comments/CommentList";
import CommentForm from "../components/comments/CommentForm";
import Loader from "../components/common/Loader";
import ROLE_ICONS from "../utils/roleIcons";
import "../styles/ChampionDetail.css";

const DIFICULTAD_LABEL = { 1: "Fácil", 2: "Media", 3: "Difícil" };

const ChampionDetail = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [champion, setChampion] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [habilidadActiva, setHabilidadActiva] = useState(0);
  const [aspectoActivo, setAspectoActivo] = useState(0);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const championData = await championService.obtener(id);
        const comentariosData = await comentarioService.listarPorChampion(id);
        setChampion(championData);
        setComentarios(comentariosData);
      } catch (err) {
        setError(err.mensaje || "Error al cargar los datos del campeón");
      } finally {
        setCargando(false);
      }
    };
    cargarDatos();
  }, [id]);

  const handleMeGusta = async (comentarioId) => {
    const actualizado = await comentarioService.darMeGusta(comentarioId);
    setComentarios((prev) =>
      prev.map((c) => (c._id === comentarioId ? actualizado : c))
    );
  };

  const handleNoMeGusta = async (comentarioId) => {
    const actualizado = await comentarioService.darNoMeGusta(comentarioId);
    setComentarios((prev) =>
      prev.map((c) => (c._id === comentarioId ? actualizado : c))
    );
  };
  
  if (cargando) return <Loader label="Cargando campeón..." />;
  if (error) return <p className="container alert alert-danger mt-4">{error}</p>;

  return (
    <div>
      <section className="champion-hero">
        <div
          className="champion-hero-bg"
          style={
            champion.imagenUrl
              ? {
                  backgroundImage: `url(${champion.imagenUrl})`,
                  backgroundPosition: champion.imagenPosicion || "center 30%",
                }
              : undefined
          }
        />
        <div className="champion-hero-scrim" />

        <div className="container">
          <div className="champion-hero-content">
            <Link to="/champions" className="eyebrow champion-hero-eyebrow d-inline-block mb-2">
              ← Volver a campeones
            </Link>
            <h1 className="champion-hero-name">{champion.nombre}</h1>
            <p className="champion-hero-desc">{champion.descripcion}</p>

            <div className="champion-hero-badges">
              <div className="champion-hero-badge">
                <span className="champion-hero-badge-label">Rol</span>
                <span className="champion-hero-badge-value d-flex align-items-center gap-2">
                  {ROLE_ICONS[champion.rolPrincipal] && (
                    <img
                      src={ROLE_ICONS[champion.rolPrincipal]}
                      alt={champion.rolPrincipal}
                      width={22}
                      height={22}
                      style={{ objectFit: "contain", borderRadius: "4px" }}
                    />
                  )}
                  {champion.rolPrincipal}
                </span>
              </div>
              <div className="champion-hero-badge">
                <span className="champion-hero-badge-label">Dificultad</span>
                <span className="champion-hero-badge-value">{DIFICULTAD_LABEL[champion.dificultad]}</span>
              </div>
              <div className="champion-hero-badge">
                <span className="champion-hero-badge-label">Tipo de daño</span>
                <span className="champion-hero-badge-value">{champion.tipoDaño}</span>
              </div>
              <div className="champion-hero-badge">
                <span className="champion-hero-badge-label">Región</span>
                <span className="champion-hero-badge-value">{champion.region}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      {champion.habilidades?.length > 0 && (
        <section className="champion-abilities-section py-5">
          <div className="container">
            <h2 className="champion-section-title mb-4">Habilidades</h2>

            <div className="row g-4">
              <div className="col-lg-5">
                <div className="d-flex gap-2 flex-wrap mb-4">
                  {champion.habilidades.map((h, index) => (
                    <button
                      type="button"
                      key={index}
                      onClick={() => setHabilidadActiva(index)}
                      className={`ability-icon-btn ${index === habilidadActiva ? "is-active" : ""}`}
                      title={h.nombre}
                    >
                      {h.iconoUrl ? (
                        <img src={h.iconoUrl} alt={h.nombre} />
                      ) : (
                        <span className="ability-icon-fallback">{h.tipo}</span>
                      )}
                      <span className="ability-icon-tag">{h.tipo}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-lg-7">
                {champion.habilidades[habilidadActiva] && (
                  <div className="ability-detail">
                    <span className="eyebrow d-block mb-1">{champion.habilidades[habilidadActiva].tipo}</span>
                    <h3 className="ability-detail-name mb-2">{champion.habilidades[habilidadActiva].nombre}</h3>
                    <p className="mb-0 champion-hero-desc">{champion.habilidades[habilidadActiva].descripcion}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {champion.aspectos?.length > 0 && (
        <section className="container py-5">
          <h2 className="champion-section-title mb-4">Aspectos disponibles</h2>

          <div className="aspect-main mb-3">
            <img src={champion.aspectos[aspectoActivo]?.imagenUrl} alt={champion.aspectos[aspectoActivo]?.nombre} />
          </div>

          <div className="d-flex gap-2 flex-wrap">
            {champion.aspectos.map((a, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setAspectoActivo(index)}
                className={`aspect-thumb ${index === aspectoActivo ? "is-active" : ""}`}
              >
                <img src={a.imagenUrl} alt={a.nombre} />
                <span className="aspect-thumb-name">{a.nombre}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="container pb-5">
        <h2 className="h4 my-4">Comentarios</h2>

        {isAuthenticated && (
          <CommentForm
            onSubmit={async (datos) => {
              const nuevo = await comentarioService.crear(id, datos);
              setComentarios((prev) => [nuevo, ...prev]);
            }}
          />
        )}

        <CommentList
          comentarios={comentarios}
          onUpdate={async (comentarioId, datos) => {
            const actualizado = await comentarioService.actualizar(comentarioId, datos);
            setComentarios((prev) =>
              prev.map((c) => (c._id === comentarioId ? actualizado : c))
            );
          }}
          onDelete={async (comentarioId) => {
            await comentarioService.eliminar(comentarioId);
            setComentarios((prev) => prev.filter((c) => c._id !== comentarioId));
          }}
          onLike={handleMeGusta}
          onDislike={handleNoMeGusta}
        />
      </div>
    </div>
  );
};

export default ChampionDetail;