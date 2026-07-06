import { useState, useEffect } from "react";
import championService from "../services/championService";
import ChampionCard from "../components/champions/ChampionCard";
import RoleFilterDropdown from "../components/champions/RoleFilterDropdown";
import Loader from "../components/common/Loader";
import "../styles/Champions.css";

const Champions = () => {
  const [champions, setChampions] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [filtroRol, setFiltroRol] = useState("");

  // Se ejecuta al montar la página, y CADA VEZ que cambia filtroRol
  // (por eso filtroRol va en el array de dependencias).
  useEffect(() => {
    const cargarChampions = async () => {
      setCargando(true);
      setError("");
      try {
        const data = await championService.listar({ rolPrincipal: filtroRol });
        setChampions(data.champions);
      } catch (err) {
        setError(err.mensaje || "No se pudieron cargar los campeones");
      } finally {
        setCargando(false);
      }
    };

    cargarChampions();
  }, [filtroRol]);

  return (
    <div className="container">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <span className="eyebrow d-block">Catálogo</span>
          <h1>Campeones</h1>
        </div>

        {/* Filtro de rol como desplegable, con icono */}
        <RoleFilterDropdown value={filtroRol} onChange={setFiltroRol} />
      </div>

      {cargando && <Loader label="Cargando campeones..." />}

      {!cargando && error && <div className="alert alert-danger">{error}</div>}

      {!cargando && !error && champions.length === 0 && (
        <div className="state-msg">
          <h3>No hay campeones todavía</h3>
          <p>Todavía no se cargó ningún campeón al catálogo.</p>
        </div>
      )}

      {!cargando && !error && champions.length > 0 && (
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-xl-5 g-3">
          {champions.map((champion) => (
            <div className="col" key={champion._id}>
              <ChampionCard champion={champion} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Champions;
