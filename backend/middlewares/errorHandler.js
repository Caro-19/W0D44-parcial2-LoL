// Middleware de manejo centralizado de errores.
// Cualquier "next(error)" o excepción dentro de un asyncHandler termina acá.
const errorHandler = (err, req, res, next) => {
  console.error("❌", err.message);

  // Id de Mongo con formato inválido
  if (err.name === "CastError") {
    return res.status(400).json({
      mensaje: "Id inválido",
    });
  }

  // Errores de validación de Mongoose (schema)
  if (err.name === "ValidationError") {
    const errores = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      mensaje: "Error de validación",
      errores,
    });
  }

  // Clave duplicada (unique: true)
  if (err.code === 11000) {
    return res.status(409).json({
      mensaje: "El recurso ya existe",
      campo: Object.keys(err.keyValue)[0],
    });
  }

  res.status(err.statusCode || 500).json({
    mensaje: err.message || "Error interno del servidor",
  });
};

// Envuelve controladores async para evitar try/catch repetidos
// y redirige cualquier error al errorHandler de arriba.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = { errorHandler, asyncHandler };
