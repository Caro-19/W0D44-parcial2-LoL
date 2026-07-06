import { useEffect, useState } from "react";
import championService from "../../services/championService";
import "../../styles/Auth.css";

// Layout de dos columnas para Login/Register: a la izquierda un campeón al
// azar del catálogo como fondo, a la derecha el panel con el formulario.
// Cada montaje elige un campeón distinto, así Login y Register no repiten
// la misma imagen.
const AuthSplitLayout = ({ eyebrow, title, children }) => {
  const [champion, setChampion] = useState(null);

  useEffect(() => {
    const cargarFondo = async () => {
      try {
        const data = await championService.listar();
        if (data.champions?.length > 0) {
          const random = data.champions[Math.floor(Math.random() * data.champions.length)];
          setChampion(random);
        }
      } catch {
        // Es solo el fondo decorativo: si falla, el panel de la izquierda
        // simplemente queda con el color sólido de por defecto.
      }
    };
    cargarFondo();
  }, []);

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div
          className="auth-visual"
          style={champion?.imagenUrl ? { backgroundImage: `url(${champion.imagenUrl})` } : undefined}
        >
          <div className="auth-visual-overlay" />
          {champion && (
            <div className="auth-visual-caption">
              <span className="eyebrow d-block mb-1">{champion.rolPrincipal}</span>
              <h2 className="auth-visual-name">{champion.nombre}</h2>
            </div>
          )}
        </div>

        <div className="auth-form-panel">
          <span className="eyebrow d-block mb-1">{eyebrow}</span>
          <h1 className="auth-title mb-4">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthSplitLayout;
