// Debe usarse siempre DESPUES de verificarToken, ya que depende de req.usuario
const verificarAdmin = (req, res, next) => {
  if (!req.usuario) {
    return res.status(401).json({
      mensaje: "No autenticado",
    });
  }

  if (req.usuario.rol !== "admin") {
    return res.status(403).json({
      mensaje: "Acceso denegado: se requiere rol de administrador",
    });
  }

  next();
};

module.exports = verificarAdmin;
