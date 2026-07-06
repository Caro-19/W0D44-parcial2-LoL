import "../styles/HexPortrait.css";

const ROL_GRADIENTES = {
  Tanque: ["#3a5a7a", "#1c2f42"],
  Luchador: ["#c8443c", "#5a1c17"],
  Mago: ["#7a4fc8", "#2c1c4a"],
  Tirador: ["#c89b3c", "#4a3a17"],
  Asesino: ["#8c1c2f", "#2a0a12"],
  Soporte: ["#0ac8b9", "#0a3a35"],
};

const HexPortrait = ({ nombre = "", imagenUrl, rolPrincipal, size = 96 }) => {
  const [c1, c2] = ROL_GRADIENTES[rolPrincipal] || ["#4a3f24", "#1c1710"];
  const inicial = nombre.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="hex-portrait" style={{ width: size, height: size * 1.06 }}>
      <div className="hex-portrait-frame">
        <div
          className="hex-portrait-fill"
          style={
            imagenUrl
              ? { backgroundImage: `url(${imagenUrl})` }
              : { background: `linear-gradient(150deg, ${c1}, ${c2})` }
          }
        >
          {!imagenUrl && <span className="hex-portrait-initial">{inicial}</span>}
        </div>
      </div>
    </div>
  );
};

export default HexPortrait;
