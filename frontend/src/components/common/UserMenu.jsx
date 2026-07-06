import { useEffect, useRef, useState } from "react";

const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M4.5 20c1.4-3.3 4.4-5 7.5-5s6.1 1.7 7.5 5" />
  </svg>
);

/**
 * Botón de usuario que, al tocarlo, despliega un panel con los datos
 * de la cuenta y la opción de cerrar sesión (en vez de mostrarlos sueltos
 * en la barra de navegación).
 *
 * variant:
 *  - "desktop": avatar + nombre, panel se abre hacia abajo a la derecha.
 *  - "compact": solo avatar (para el header en mobile).
 *  - "bottomNav": icono + label apilados (bottom nav), panel se abre hacia arriba.
 */
const UserMenu = ({ usuario, isAdmin, onLogout, variant = "desktop" }) => {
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

  const handleLogoutClick = () => {
    setAbierto(false);
    onLogout();
  };

  const primerNombre = usuario?.nombre?.split(" ")[0] || "Perfil";

  return (
    <div className={`user-menu user-menu-${variant}`} ref={ref}>
      <button
        type="button"
        className={`user-menu-trigger user-menu-trigger-${variant}`}
        onClick={() => setAbierto((v) => !v)}
        aria-haspopup="true"
        aria-expanded={abierto}
      >
        <span className="user-menu-avatar">
          <IconUser />
        </span>
        {variant === "desktop" && <span className="user-menu-name">{usuario?.nombre}</span>}
        {variant === "bottomNav" && <span>{primerNombre}</span>}
      </button>

      {abierto && (
        <div className="user-menu-panel">
          <div className="user-menu-panel-header">
            <span className="user-menu-panel-name">{usuario?.nombre}</span>
            {isAdmin && <span className="badge text-bg-warning">admin</span>}
          </div>
          <button type="button" className="user-menu-logout" onClick={handleLogoutClick}>
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
