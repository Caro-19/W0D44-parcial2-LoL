const { body, param } = require("express-validator");

const crearComentarioValidator = [
  param("championId").isMongoId().withMessage("El id de campeón no es válido"),

  body("texto")
    .trim()
    .notEmpty()
    .withMessage("El texto del comentario es obligatorio")
    .isLength({ min: 3, max: 500 })
    .withMessage("El comentario debe tener entre 3 y 500 caracteres"),

  body("calificacion")
    .notEmpty()
    .withMessage("La calificación es obligatoria")
    .isInt({ min: 1, max: 5 })
    .withMessage("La calificación debe ser un número entre 1 y 5"),
];

const actualizarComentarioValidator = [
  param("id").isMongoId().withMessage("El id del comentario no es válido"),

  body("texto").optional().trim().isLength({ min: 3, max: 500 }).withMessage("El comentario debe tener entre 3 y 500 caracteres"),

  body("calificacion").optional().isInt({ min: 1, max: 5 }).withMessage("La calificación debe ser un número entre 1 y 5"),
];

const idValidator = [param("id").isMongoId().withMessage("El id proporcionado no es válido")];

const championIdValidator = [param("championId").isMongoId().withMessage("El id de campeón no es válido")];

module.exports = {
  crearComentarioValidator,
  actualizarComentarioValidator,
  idValidator,
  championIdValidator,
};
