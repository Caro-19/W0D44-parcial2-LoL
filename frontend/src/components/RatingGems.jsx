import "../styles/RatingGems.css";

// Muestra (o permite elegir, si es interactivo) una calificación 1-5
// representada como gemas, en línea con la estética hextech del resto de la UI.
const RatingGems = ({ value = 0, onChange, interactive = false }) => {
  const gemas = [1, 2, 3, 4, 5];

  return (
    <div className={`rating-gems ${interactive ? "is-interactive" : ""}`}>
      {gemas.map((n) => (
        <span
          key={n}
          className={`gem ${n <= value ? "gem-filled" : ""}`}
          onClick={interactive ? () => onChange(n) : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? `Calificar con ${n}` : undefined}
        >
          ◆
        </span>
      ))}
    </div>
  );
};

export default RatingGems;
