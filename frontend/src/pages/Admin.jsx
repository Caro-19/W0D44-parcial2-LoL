import { useState, useEffect, useMemo } from "react";
import championService from "../services/championService";
import comentarioService from "../services/comentarioService";
import ChampionForm from "../components/champions/ChampionForm";
import Loader from "../components/common/Loader";
import "../styles/Admin.css";

const ROLES = ["Tanque", "Luchador", "Mago", "Tirador", "Asesino", "Soporte"];

const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const IconChevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const IconComment = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const IconThumbUp = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zm0 0 4.5-8a2 2 0 0 1 2 2v4h5.2a2 2 0 0 1 1.97 2.34l-1.2 7A2 2 0 0 1 17.5 20H9a2 2 0 0 1-2-2" />
  </svg>
);

const Admin = () => {
  const [champions, setChampions] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [mostrarCrear, setMostrarCrear] = useState(false);
  const [editandoChampion, setEditandoChampion] = useState(null); // null = no se está editando ninguno

  const [busqueda, setBusqueda] = useState("");
  const [filtroRol, setFiltroRol] = useState("");
  const [expandidoId, setExpandidoId] = useState(null);

  // Cache de stats por campeón, para no volver a pedir los comentarios
  // cada vez que se abre/cierra el mismo campeón.
  const [statsPorChampion, setStatsPorChampion] = useState({});
  const [cargandoStatsId, setCargandoStatsId] = useState(null);

  const cargarChampions = async () => {
    setCargando(true);
    setError("");
    try {
      const data = await championService.listar();
      setChampions(data.champions);
    } catch (err) {
      setError(err.mensaje || "No se pudieron cargar los campeones");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarChampions();
  }, []);

  const handleCrear = async (datos) => {
    const nuevo = await championService.crear(datos);
    setChampions((prev) => [nuevo, ...prev]);
    setMostrarCrear(false);
  };

  const handleActualizar = async (datos) => {
    const actualizado = await championService.actualizar(editandoChampion._id, datos);
    setChampions((prev) =>
      prev.map((c) => (c._id === actualizado._id ? actualizado : c))
    );
    setEditandoChampion(null);
  };

  const handleEliminar = async (id) => {
    const confirmar = window.confirm("¿Seguro que querés eliminar este campeón? Esta acción no se puede deshacer.");
    if (!confirmar) return;

    try {
      await championService.eliminar(id);
      setChampions((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.mensaje || "No se pudo eliminar el campeón");
    }
  };

  // Al tocar un campeón: lo expande y, si todavía no tenemos sus stats
  // en caché, pide sus comentarios y calcula total de comentarios + likes.
  const toggleExpandido = async (champion) => {
    const id = champion._id;

    if (expandidoId === id) {
      setExpandidoId(null);
      return;
    }

    setExpandidoId(id);
    setEditandoChampion(null);
    setMostrarCrear(false);

    if (!statsPorChampion[id]) {
      setCargandoStatsId(id);
      try {
        const comentarios = await comentarioService.listarPorChampion(id);
        const totalLikes = comentarios.reduce((acc, c) => acc + (c.likes?.length || 0), 0);
        setStatsPorChampion((prev) => ({
          ...prev,
          [id]: { totalComentarios: comentarios.length, totalLikes },
        }));
      } catch {
        setStatsPorChampion((prev) => ({
          ...prev,
          [id]: { totalComentarios: "—", totalLikes: "—" },
        }));
      } finally {
        setCargandoStatsId(null);
      }
    }
  };

  const championesFiltrados = useMemo(() => {
    return champions.filter((c) => {
      const coincideRol = !filtroRol || c.rolPrincipal === filtroRol;
      const coincideBusqueda = !busqueda || c.nombre.toLowerCase().includes(busqueda.toLowerCase());
      return coincideRol && coincideBusqueda;
    });
  }, [champions, filtroRol, busqueda]);

  if (cargando) return <Loader label="Cargando panel de administración..." />;

  return (
    <div className="container">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <span className="eyebrow d-block">Panel</span>
          <h1>Administración de campeones</h1>
        </div>

        <button
          className="btn btn-gold"
          onClick={() => {
            setEditandoChampion(null);
            setExpandidoId(null);
            setMostrarCrear((prev) => !prev);
          }}
        >
          {mostrarCrear ? "Cancelar" : "+ Nuevo campeón"}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Stats generales ---------------------------------------------------- */}
      <div className="admin-stats-bar">
        <div className="admin-stat-card">
          <span className="admin-stat-value">{champions.length}</span>
          <span className="admin-stat-label">Campeones totales</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-value">{championesFiltrados.length}</span>
          <span className="admin-stat-label">Coinciden con el filtro</span>
        </div>
      </div>

      {/* Formulario de creación, se muestra/oculta con el botón de arriba */}
      {mostrarCrear && (
        <div className="mb-4">
          <ChampionForm onSubmit={handleCrear} submitLabel="Crear campeón" />
        </div>
      )}

      {/* Buscador + filtro por rol ------------------------------------------ */}
      <div className="admin-toolbar">
        <div className="admin-search">
          <IconSearch />
          <input
            type="text"
            className="form-control"
            placeholder="Buscar campeón por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="role-pills">
          <button
            type="button"
            className={`role-pill ${filtroRol === "" ? "is-active" : ""}`}
            onClick={() => setFiltroRol("")}
          >
            Todos
          </button>
          {ROLES.map((rol) => (
            <button
              type="button"
              key={rol}
              className={`role-pill ${filtroRol === rol ? "is-active" : ""}`}
              onClick={() => setFiltroRol(rol)}
            >
              {rol}
            </button>
          ))}
        </div>
      </div>

      {championesFiltrados.length === 0 ? (
        <div className="state-msg">
          <h3>No hay campeones que coincidan</h3>
          <p>Probá con otro nombre o quitá el filtro de rol.</p>
        </div>
      ) : (
        <div className="admin-champion-list">
          {championesFiltrados.map((champion) => {
            const abierto = expandidoId === champion._id;
            const stats = statsPorChampion[champion._id];
            const estaEditandoEste = editandoChampion?._id === champion._id;

            return (
              <div key={champion._id} className={`admin-champion-row ${abierto ? "is-open" : ""}`}>
                <div className="admin-champion-summary" onClick={() => toggleExpandido(champion)}>
                  <div className="admin-champion-avatar">
                    {champion.imagenUrl ? (
                      <img src={champion.imagenUrl} alt={champion.nombre} />
                    ) : (
                      champion.nombre.charAt(0)
                    )}
                  </div>

                  <span className="admin-champion-name">{champion.nombre}</span>
                  <span className="role-tag">{champion.rolPrincipal}</span>
                  <span className="admin-champion-region">{champion.region}</span>

                  <span className="admin-champion-chevron">
                    <IconChevron />
                  </span>
                </div>

                {abierto && (
                  <div className="admin-champion-details">
                    {estaEditandoEste ? (
                      <>
                        <h5 className="mb-3">Editando: {editandoChampion.nombre}</h5>
                        <ChampionForm
                          initialValues={editandoChampion}
                          onSubmit={handleActualizar}
                          submitLabel="Guardar cambios"
                        />
                        <button
                          className="btn btn-outline-secondary btn-sm mt-2"
                          onClick={() => setEditandoChampion(null)}
                        >
                          Cancelar edición
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="admin-champion-metrics">
                          <span className="admin-metric">
                            <IconThumbUp />
                            {cargandoStatsId === champion._id ? "..." : stats?.totalLikes ?? 0} likes totales
                          </span>
                          <span className="admin-metric">
                            <IconComment />
                            {cargandoStatsId === champion._id ? "..." : stats?.totalComentarios ?? 0} comentarios
                          </span>
                        </div>

                        <div className="admin-champion-detail-actions">
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => {
                              setMostrarCrear(false);
                              setEditandoChampion(champion);
                            }}
                          >
                            Editar
                          </button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => handleEliminar(champion._id)}>
                            Eliminar
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Admin;