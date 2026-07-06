import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const destinoDespuesDeLogin = location.state?.from?.pathname || "/champions";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Completá email y contraseña");
      return;
    }

    setEnviando(true);
    try {
      await login(form);
      navigate(destinoDespuesDeLogin, { replace: true });
    } catch (err) {
      setError(err.mensaje || "No se pudo iniciar sesión");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AuthSplitLayout eyebrow="Bienvenido de nuevo" title="Ingresar">
      <form onSubmit={handleSubmit}>
        {error && <div className="alert alert-danger py-2">{error}</div>}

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
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="btn btn-gold w-100" disabled={enviando}>
          {enviando ? "Ingresando..." : "Ingresar"}
        </button>

        <p className="text-center text-body-secondary small mt-3 mb-0">
          ¿No tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
};

export default Login;
