import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logoLol from "../../assets/logo/lol.png";
import UserMenu from "./UserMenu";
import "../../styles/Navbar.css";

// Iconos simples en línea (sin depender de ninguna librería de íconos).
const IconHome = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v8.5A1.5 1.5 0 0 0 7 20h10a1.5 1.5 0 0 0 1.5-1.5V10" />
  </svg>
);

const IconChampions = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.5 20.5 7v6.5c0 5-3.6 7.3-8.5 8.9-4.9-1.6-8.5-3.9-8.5-8.9V7z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const IconAdmin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 13.5a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V19.5a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H4.5a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H10a1.65 1.65 0 0 0 1-1.51V4.5a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V10c.63.24 1.13.7 1.51 1H19.5a2 2 0 1 1 0 4z" />
  </svg>
);

const IconComments = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 5.5h16v10H9.5L5 19v-3.5H4z" />
  </svg>
);

const Navbar = () => {
  const { isAuthenticated, isAdmin, usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }) => `nav-link ${isActive ? "active fw-semibold" : ""}`;
  const bottomNavClass = ({ isActive }) => `bottom-nav-item ${isActive ? "is-active" : ""}`;

  return (
    <>
      {}
      <header className="site-header sticky-top">
        <div className="container d-flex align-items-center py-2">
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2 mb-0">
            <img src={logoLol} alt="League of Legends" width={32} height={32} />
            <span className="d-flex flex-column lh-1">
              <span className="fw-semibold">
                Runas <span className="text-warning">&amp; Leyendas</span>
              </span>
              <span className="site-header-tagline">fan wiki no oficial</span>
            </span>
          </Link>

          <div className="d-none d-lg-flex align-items-center gap-3 ms-auto">
            <nav className="navbar-nav flex-row gap-3">
              <NavLink to="/" end className={navLinkClass}>
                Inicio
              </NavLink>
              <NavLink to="/champions" className={navLinkClass}>
                Campeones
              </NavLink>

              {isAdmin && (
                <NavLink to="/admin" className={navLinkClass}>
                  Admin
                </NavLink>
              )}

              {isAuthenticated && (
                <NavLink to="/mis-comentarios" className={navLinkClass}>
                  Mis comentarios
                </NavLink>
              )}
            </nav>

            <div className="d-flex align-items-center gap-2">
              {isAuthenticated ? (
                <UserMenu usuario={usuario} isAdmin={isAdmin} onLogout={handleLogout} variant="desktop" />
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-secondary btn-sm">
                    Ingresar
                  </Link>
                  <Link to="/register" className="btn btn-gold btn-sm">
                    Registrarme
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* En mobile, mostramos solo un acceso rápido a la cuenta arriba a la derecha */}
          <div className="d-flex d-lg-none align-items-center ms-auto">
            {isAuthenticated ? (
              <UserMenu usuario={usuario} isAdmin={isAdmin} onLogout={handleLogout} variant="compact" />
            ) : (
              <Link to="/login" className="btn btn-gold btn-sm">
                Ingresar
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Nav inferior estilo app, solo visible en mobile/tablet chico.
          La cuenta/perfil NO va acá: queda arriba (ver UserMenu en el header). */}
      <nav className="bottom-nav d-flex d-lg-none">
        <NavLink to="/" end className={bottomNavClass}>
          <IconHome />
          <span>Inicio</span>
        </NavLink>
        <NavLink to="/champions" className={bottomNavClass}>
          <IconChampions />
          <span>Campeones</span>
        </NavLink>

        {isAuthenticated && (
          <NavLink to="/mis-comentarios" className={bottomNavClass}>
            <IconComments />
            <span>Comentarios</span>
          </NavLink>
        )}

        {isAdmin && (
          <NavLink to="/admin" className={bottomNavClass}>
            <IconAdmin />
            <span>Admin</span>
          </NavLink>
        )}
      </nav>
    </>
  );
};

export default Navbar;