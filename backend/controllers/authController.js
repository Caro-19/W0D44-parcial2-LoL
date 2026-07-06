const authService = require("../services/authService");
const { asyncHandler } = require("../middlewares/errorHandler");

// REGISTRO
const register = asyncHandler(async (req, res) => {
  const { nombre, email, password } = req.body;

  const { token, usuario } = await authService.registrarUsuario({
    nombre,
    email,
    password,
  });

  res.status(201).json({
    mensaje: "Usuario creado correctamente",
    token,
    usuario,
  });
});

// LOGIN
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { token, usuario } = await authService.loginUsuario({ email, password });

  res.json({
    mensaje: "Login exitoso",
    token,
    usuario,
  });
});

module.exports = {
  register,
  login,
};
