// Usa el spinner nativo de Bootstrap (spinner-border) en vez del
// hexágono animado a mano que teníamos antes.
const Loader = ({ label = "Cargando..." }) => (
  <div className="d-flex align-items-center justify-content-center gap-2 text-body-secondary py-5">
    <div className="spinner-border spinner-border-sm text-warning" role="status" aria-hidden="true" />
    <span>{label}</span>
  </div>
);

export default Loader;
