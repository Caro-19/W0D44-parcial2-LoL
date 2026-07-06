import { Link } from "react-router-dom";
import ROLE_ICONS from "../../utils/roleIcons";
import "../../styles/ChampionCard.css";

const ROL_GRADIENTES = {
  Tanque: ["#3a5a7a", "#1c2f42"],
  Luchador: ["#c8443c", "#5a1c17"],
  Mago: ["#7a4fc8", "#2c1c4a"],
  Tirador: ["#c89b3c", "#4a3a17"],
  Asesino: ["#8c1c2f", "#2a0a12"],
  Soporte: ["#0ac8b9", "#0a3a35"],
};

const ChampionCard = ({ champion }) => {
  const [c1, c2] = ROL_GRADIENTES[champion.rolPrincipal] || ["#4a3f24", "#1c1710"];

  return (
    <Link to={`/champions/${champion._id}`} className="champion-poster text-decoration-none">
      <div
        className="champion-poster-img"
        style={
          champion.imagenUrl
            ? { backgroundImage: `url(${champion.imagenUrl})` }
            : { background: `linear-gradient(160deg, ${c1}, ${c2})` }
        }
      />

      {/* Pips de dificultad, arriba a la derecha, aparecen al pasar el mouse */}
      <div className="champion-poster-difficulty" title="Dificultad">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`pip ${n <= champion.dificultad ? "pip-on" : ""}`} />
        ))}
      </div>

      <div className="champion-poster-overlay" />

      <div className="champion-poster-info">
        <span className="eyebrow d-flex align-items-center gap-1 mb-1">
          {ROLE_ICONS[champion.rolPrincipal] && (
            <img
              src={ROLE_ICONS[champion.rolPrincipal]}
              alt={champion.rolPrincipal}
              className="champion-poster-role-icon"
              width={16}
              height={16}
            />
          )}
          {champion.rolPrincipal}
        </span>
        <h3 className="champion-poster-name">{champion.nombre}</h3>
      </div>
    </Link>
  );
};

export default ChampionCard;