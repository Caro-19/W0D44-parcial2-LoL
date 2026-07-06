const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generarJWT = require("../utils/jwt");

class ApiError extends Error {
  constructor(statusCode, mensaje) {
    super(mensaje);
    this.statusCode = statusCode;
  }
}

const registrarUsuario = async ({ nombre, email, password }) => {
  const existente = await User.findOne({ email });

  if (existente) {
    throw new ApiError(409, "Ya existe un usuario con ese email");
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const usuario = new User({
    nombre,
    email,
    password: passwordHash,
  });

  await usuario.save();

  const token = generarJWT(usuario);

  return {
    token,
    usuario: {
      id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    },
  };
};

const loginUsuario = async ({ email, password }) => {
  const usuario = await User.findOne({ email });

  if (!usuario) {
    throw new ApiError(404, "Usuario no encontrado");
  }

  const passwordCorrecta = await bcrypt.compare(password, usuario.password);

  if (!passwordCorrecta) {
    throw new ApiError(401, "Contraseña incorrecta");
  }

  const token = generarJWT(usuario);

  return {
    token,
    usuario: {
      id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    },
  };
};

module.exports = { registrarUsuario, loginUsuario, ApiError };
