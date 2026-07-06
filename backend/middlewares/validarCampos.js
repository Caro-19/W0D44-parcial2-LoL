const { validationResult } = require("express-validator");

// Recolecta los errores generados por las validaciones (express-validator)
// definidas en cada ruta y corta la ejecucion si existe algun error.
const validarCampos = (req, res, next) => {
  const errores = validationResult(req);

  if (!errores.isEmpty()) {
    return res.status(400).json({
      mensaje: "Error de validación",
      errores: errores.array().map((err) => ({
        campo: err.path,
        mensaje: err.msg,
      })),
    });
  }

  next();
};

module.exports = validarCampos;
