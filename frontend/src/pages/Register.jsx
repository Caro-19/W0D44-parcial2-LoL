import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validar = () => {
    if (form.nombre.trim().length < 2) return "El nombre debe tener al menos 2 caracteres";
    if (!form.email.trim()) return "El email es obligatorio";
    if (form.password.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorValidacion = validar();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    setError("");
    setEnviando(true);
    try {
      await register(form);
      navigate("/champions", { replace: true });
    } catch (err) {
      setError(err.mensaje || "No se pudo crear la cuenta");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AuthSplitLayout eyebrow="Unite a la liga" title="Crear cuenta">
      <form onSubmit={handleSubmit}>
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">
            Nombre
          </label>
          <input
            id="nombre"
            name="nombre"
            className="form-control"
            autoComplete="name"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Tu nombre"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="vos@ejemplo.com"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-control"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <button type="submit" className="btn btn-gold w-100" disabled={enviando}>
          {enviando ? "Creando cuenta..." : "Registrarme"}
        </button>

        <p className="text-center text-body-secondary small mt-3 mb-0">
          ¿Ya tenés cuenta? <Link to="/login">Ingresá</Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
};

export default Register;
