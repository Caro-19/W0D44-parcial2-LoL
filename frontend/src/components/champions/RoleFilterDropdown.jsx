import { useEffect, useRef, useState } from "react";
import ROLE_ICONS from "../../utils/roleIcons";

const ROLES = ["Tanque", "Luchador", "Mago", "Tirador", "Asesino", "Soporte"];

/**
 * Filtro de rol como desplegable (en vez de mostrar todos los roles
 * sueltos en fila), para que no se vea desbordado en mobile.
 */
const RoleFilterDropdown = ({ value, onChange }) => {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!abierto) return;

    const handleClickFuera = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false);
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setAbierto(false);
    };

    document.addEventListener("mousedown", handleClickFuera);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickFuera);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [abierto]);

  const seleccionar = (rol) => {
    onChange(rol);
    setAbierto(false);
  };

  return (
    <div className="role-filter-dropdown" ref={ref}>
      <button
        type="button"
        className="role-filter-trigger"
        onClick={() => setAbierto((v) => !v)}
        aria-haspopup="true"
        aria-expanded={abierto}
      >
        {value ? (
          <>
            <img src={ROLE_ICONS[value]} alt={value} width={18} height={18} />
            <span>{value}</span>
          </>
        ) : (
          <span>Todos los roles</span>
        )}
        <svg className="role-filter-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {abierto && (
        <div className="role-filter-menu">
          <button
            type="button"
            className={`role-filter-option ${value === "" ? "active" : ""}`}
            onClick={() => seleccionar("")}
          >
            Todos los roles
          </button>
          {ROLES.map((rol) => (
            <button
              key={rol}
              type="button"
              className={`role-filter-option ${value === rol ? "active" : ""}`}
              onClick={() => seleccionar(rol)}
            >
              <img src={ROLE_ICONS[rol]} alt={rol} width={18} height={18} />
              <span>{rol}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoleFilterDropdown;
