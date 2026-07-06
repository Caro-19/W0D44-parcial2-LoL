import { useState } from "react";

const ROLES = ["Tanque", "Luchador", "Mago", "Tirador", "Asesino", "Soporte"];
const TIPOS_DAÑO = ["Fisico", "Magico", "Mixto"];
const TIPOS_HABILIDAD = ["Pasiva", "Q", "W", "E", "R"];

const valoresPorDefecto = {
  nombre: "",
  rolPrincipal: "Tanque",
  region: "",
  dificultad: 1,
  tipoDaño: "Fisico",
  descripcion: "",
  imagenUrl: "",
  imagenPosicion: "center 30%",
  // Precargamos los 5 casilleros porque las habilidades son obligatorias:
  // así solo hay que completar nombre/descripción de cada una, no agregarlas.
  habilidades: TIPOS_HABILIDAD.map((tipo) => ({ nombre: "", tipo, descripcion: "", iconoUrl: "" })),
  aspectos: [],
};

const ChampionForm = ({ initialValues, onSubmit, submitLabel = "Guardar" }) => {
  const [form, setForm] = useState({ ...valoresPorDefecto, ...initialValues });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "dificultad" ? Number(value) : value }));
  };

  // --- Habilidades: agregar, quitar y editar un campo de una habilidad puntual ---
  const agregarHabilidad = () => {
    setForm((prev) => ({
      ...prev,
      habilidades: [...prev.habilidades, { nombre: "", tipo: "Pasiva", descripcion: "", iconoUrl: "" }],
    }));
  };

  const quitarHabilidad = (index) => {
    setForm((prev) => ({
      ...prev,
      habilidades: prev.habilidades.filter((_, i) => i !== index),
    }));
  };

  const cambiarHabilidad = (index, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      habilidades: prev.habilidades.map((h, i) => (i === index ? { ...h, [campo]: valor } : h)),
    }));
  };

  // --- Aspectos (skins): mismo patrón que habilidades ---
  const agregarAspecto = () => {
    setForm((prev) => ({
      ...prev,
      aspectos: [...prev.aspectos, { nombre: "", imagenUrl: "" }],
    }));
  };

  const quitarAspecto = (index) => {
    setForm((prev) => ({
      ...prev,
      aspectos: prev.aspectos.filter((_, i) => i !== index),
    }));
  };

  const cambiarAspecto = (index, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      aspectos: prev.aspectos.map((a, i) => (i === index ? { ...a, [campo]: valor } : a)),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.nombre.trim().length < 2) {
      setError("El nombre debe tener al menos 2 caracteres");
      return;
    }
    if (!form.region.trim()) {
      setError("La región es obligatoria");
      return;
    }
    if (form.descripcion.trim().length < 10) {
      setError("La descripción debe tener al menos 10 caracteres");
      return;
    }

    const tiposCargados = form.habilidades.map((h) => h.tipo);
    const tiposFaltantes = TIPOS_HABILIDAD.filter((t) => !tiposCargados.includes(t));
    if (tiposFaltantes.length > 0) {
      setError(`Te faltan las habilidades: ${tiposFaltantes.join(", ")}`);
      return;
    }
    if (form.habilidades.some((h) => !h.nombre.trim() || !h.descripcion.trim())) {
      setError("Todas las habilidades necesitan nombre y descripción");
      return;
    }

    setEnviando(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.mensaje || "No se pudo guardar el campeón");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="card bg-body-secondary p-4" onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          className="form-control"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej: Ahri"
        />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="rolPrincipal" className="form-label">
            Rol principal
          </label>
          <select id="rolPrincipal" name="rolPrincipal" className="form-select" value={form.rolPrincipal} onChange={handleChange}>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="tipoDaño" className="form-label">
            Tipo de daño
          </label>
          <select id="tipoDaño" name="tipoDaño" className="form-select" value={form.tipoDaño} onChange={handleChange}>
            {TIPOS_DAÑO.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="region" className="form-label">
            Región
          </label>
          <input
            id="region"
            name="region"
            className="form-control"
            value={form.region}
            onChange={handleChange}
            placeholder="Ej: Ionia"
          />
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="dificultad" className="form-label">
            Dificultad (1-3)
          </label>
          <select id="dificultad" name="dificultad" className="form-select" value={form.dificultad} onChange={handleChange}>
            <option value={1}>1 — Fácil</option>
            <option value={2}>2 — Media</option>
            <option value={3}>3 — Difícil</option>
          </select>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="imagenUrl" className="form-label">
          URL de imagen (opcional)
        </label>
        <input
          id="imagenUrl"
          name="imagenUrl"
          className="form-control"
          value={form.imagenUrl}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="imagenPosicion" className="form-label">
          Encuadre de la imagen (opcional)
        </label>
        <input
          id="imagenPosicion"
          name="imagenPosicion"
          className="form-control"
          value={form.imagenPosicion}
          onChange={handleChange}
          placeholder="center 30%"
        />
        <div className="form-text">
          Controla qué parte de la imagen se ve en el banner de la página del campeón. El primer valor
          mueve el recorte a los costados (left/center/right), el segundo hacia arriba o abajo (0% = arriba
          del todo, 100% = abajo del todo). Si la cara del campeón queda cortada, probá subir o bajar el
          segundo número, por ejemplo <code>center 15%</code> o <code>center 45%</code>.
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="descripcion" className="form-label">
          Descripción
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          className="form-control"
          value={form.descripcion}
          onChange={handleChange}
          rows={4}
        />
      </div>

      {/* Habilidades: Pasiva, Q, W, E, R ------------------------------------ */}
      <div className="mb-4">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <label className="form-label mb-0">Habilidades (obligatorias: Pasiva, Q, W, E, R)</label>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={agregarHabilidad}>
            + Agregar habilidad
          </button>
        </div>

        {form.habilidades.length === 0 && (
          <p className="text-body-secondary small mb-0">Todavía no agregaste ninguna habilidad.</p>
        )}

        {form.habilidades.map((h, index) => (
          <div key={index} className="card bg-body p-3 mb-2">
            <div className="row g-2">
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={h.tipo}
                  onChange={(e) => cambiarHabilidad(index, "tipo", e.target.value)}
                >
                  {TIPOS_HABILIDAD.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="Nombre de la habilidad"
                  value={h.nombre}
                  onChange={(e) => cambiarHabilidad(index, "nombre", e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="URL del icono (opcional)"
                  value={h.iconoUrl}
                  onChange={(e) => cambiarHabilidad(index, "iconoUrl", e.target.value)}
                />
              </div>
              <div className="col-md-1 d-flex">
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm ms-auto"
                  onClick={() => quitarHabilidad(index)}
                  title="Quitar habilidad"
                >
                  ✕
                </button>
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  placeholder="Descripción de la habilidad"
                  rows={2}
                  value={h.descripcion}
                  onChange={(e) => cambiarHabilidad(index, "descripcion", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Aspectos: skins disponibles ---------------------------------------- */}
      <div className="mb-4">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <label className="form-label mb-0">Aspectos (skins)</label>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={agregarAspecto}>
            + Agregar aspecto
          </button>
        </div>

        {form.aspectos.length === 0 && (
          <p className="text-body-secondary small mb-0">Todavía no agregaste ningún aspecto.</p>
        )}

        {form.aspectos.map((a, index) => (
          <div key={index} className="row g-2 mb-2 align-items-center">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Nombre del aspecto"
                value={a.nombre}
                onChange={(e) => cambiarAspecto(index, "nombre", e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <input
                className="form-control"
                placeholder="URL de la imagen"
                value={a.imagenUrl}
                onChange={(e) => cambiarAspecto(index, "imagenUrl", e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <button
                type="button"
                className="btn btn-outline-danger btn-sm w-100"
                onClick={() => quitarAspecto(index)}
                title="Quitar aspecto"
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-gold w-100" disabled={enviando}>
        {enviando ? "Guardando..." : submitLabel}
      </button>
    </form>
  );
};

export default ChampionForm;
