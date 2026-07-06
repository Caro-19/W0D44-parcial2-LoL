import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import championService from "../services/championService";
import ROLE_ICONS from "../utils/roleIcons";
import logoLol from "../assets/logo/League-of-Legends-logo.png";
import "../styles/Home.css";

// Icono de rol: usa las imágenes reales de assets/rol (mismas que en el catálogo).
const RoleIcon = ({ tipo }) => <img src={ROLE_ICONS[tipo]} alt={tipo} />;

const ROLES = ["Asesino", "Luchador", "Mago", "Tirador", "Soporte", "Tanque"];

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [champions, setChampions] = useState([]);
  const [destacado, setDestacado] = useState(null);
  const [rolActivo, setRolActivo] = useState(null);

  // Carga el catálogo completo una sola vez: lo usamos tanto para elegir
  // el campeón destacado inicial como para poder cambiarlo por rol después.
  useEffect(() => {
    const cargarChampions = async () => {
      try {
        const data = await championService.listar();
        if (data.champions?.length > 0) {
          setChampions(data.champions);
          const random = data.champions[Math.floor(Math.random() * data.champions.length)];
          setDestacado(random);
        }
      } catch {
        // Silencioso: es solo un adorno visual, no algo crítico para la página.
      }
    };
    cargarChampions();
  }, []);

  // Al tocar un ícono de rol, mostramos un campeón al azar de ese rol
  // (no navega a ningún lado, para eso ya está el botón "Ver campeones").
  const elegirPorRol = (rol) => {
    const delRol = champions.filter((c) => c.rolPrincipal === rol);
    if (delRol.length === 0) return;

    const random = delRol[Math.floor(Math.random() * delRol.length)];
    setDestacado(random);
    setRolActivo(rol);
  };

  return (
    <div>
      {/* Hero: presentación de la app --------------------------------------- */}
      <section className="home-hero container">
        <span className="home-hero-mark">
          <img src={logoLol} alt="LOL" className="img-fluid" />
        </span>
        <span className="eyebrow d-block mb-2">Runas &amp; Leyendas</span>
        <h1 className="home-hero-title">Conocé a fondo a los campeones de League of Legends</h1>
        <p className="home-hero-desc">
          Esta es una comunidad de invocadores hecha por y para fans: explorá el catálogo completo de campeones,
          leé su historia y sus habilidades, y compartí tu propia experiencia jugándolos. Calificá a cada campeón,
          dejá tu comentario y sumate a lo que opinan otros jugadores.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/champions" className="btn btn-gold btn-lg">
            Ver campeones
          </Link>

          {!isAuthenticated && (
            <Link to="/register" className="btn btn-outline-secondary btn-lg">
              Crear cuenta
            </Link>
          )}
        </div>
      </section>

      {/* Cuál es tu campeón favorito ------------------------------------------ */}
      <section className="home-favorite-section">
        <span className="home-favorite-watermark">⬡</span>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="eyebrow d-block mb-1">Descubrí</span>
              <h2 className="home-favorite-title">¿Cuál es tu campeón favorito?</h2>
              <p className="home-favorite-desc mb-4">
                Desde tanques que aguantan el frente de batalla hasta asesinos que definen la partida en segundos.
                Explorá todos los roles y encontrá (o redescubrí) al campeón que más se juega a tu estilo.
              </p>

              <Link to="/champions" className="btn btn-gold btn-lg">
                Ver campeones
              </Link>

              <div className="role-badges">
                {ROLES.map((rol) => (
                  <button
                    type="button"
                    key={rol}
                    onClick={() => elegirPorRol(rol)}
                    className={`role-badge ${rolActivo === rol ? "is-active" : ""}`}
                  >
                    <span className="role-badge-icon">
                      <RoleIcon tipo={rol} />
                    </span>
                    <span>{rol}s</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="col-lg-5">
              {destacado && (
                <>
                  <div className="featured-champion-wrap">
                    <span className="featured-champion-ring" />
                    <div className="featured-champion">
                      {destacado.imagenUrl ? (
                        <img src={destacado.imagenUrl} alt={destacado.nombre} />
                      ) : (
                        <span className="featured-champion-fallback">{destacado.nombre.charAt(0)}</span>
                      )}
                    </div>
                  </div>
                  <div className="featured-champion-caption">
                    <h3 className="featured-champion-name mb-1">{destacado.nombre}</h3>
                    <span className="eyebrow">{destacado.rolPrincipal}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;