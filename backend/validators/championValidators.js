const { body, param } = require("express-validator");

const ROLES_VALIDOS = ["Tanque", "Luchador", "Mago", "Tirador", "Asesino", "Soporte"];
const TIPOS_DANIO_VALIDOS = ["Fisico", "Magico", "Mixto"];
const REGIONES_VALIDAS = ["Jonia", "Runaterra", "Demacia", "Noxus", "Ionia", "Freljord", "Piltover", "Zaun", "Shurima", "Bandle City", "Targon", "Islas de la Sombra"];
const TIPOS_HABILIDAD_VALIDOS = ["Pasiva", "Q", "W", "E", "R"];

// Chequea que el array de habilidades tenga las 5 (Pasiva, Q, W, E, R).
// Se reutiliza tanto en crear como en actualizar.
const validarHabilidadesCompletas = (arr) => {
  const tipos = arr.map((h) => h?.tipo);
  const faltantes = TIPOS_HABILIDAD_VALIDOS.filter((t) => !tipos.includes(t));
  if (faltantes.length > 0) {
    throw new Error(`Faltan las habilidades: ${faltantes.join(", ")}`);
  }
  return true;
};

const crearChampionValidator = [
  body("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .isLength({ min: 2 })
    .withMessage("El nombre debe tener al menos 2 caracteres"),

  body("rolPrincipal")
    .trim()
    .notEmpty()
    .withMessage("El rol principal es obligatorio")
    .isIn(ROLES_VALIDOS)
    .withMessage(`El rol debe ser uno de: ${ROLES_VALIDOS.join(", ")}`),

  body("region")
    .trim()
    .notEmpty()
    .withMessage("La región es obligatoria")
    .isIn(REGIONES_VALIDAS)
    .withMessage(`La región debe ser una de: ${REGIONES_VALIDAS.join(", ")}`),

  body("dificultad")
    .notEmpty()
    .withMessage("La dificultad es obligatoria")
    .isInt({ min: 1, max: 3 })
    .withMessage("La dificultad debe ser un número entre 1 y 3"),

  body("tipoDaño")
    .trim()
    .notEmpty()
    .withMessage("El tipo de daño es obligatorio")
    .isIn(TIPOS_DANIO_VALIDOS)
    .withMessage(`El tipo de daño debe ser uno de: ${TIPOS_DANIO_VALIDOS.join(", ")}`),

  body("descripcion")
    .trim()
    .notEmpty()
    .withMessage("La descripción es obligatoria")
    .isLength({ min: 20 })
    .withMessage("La descripción debe tener al menos 20 caracteres"),

  body("imagenUrl").optional({ checkFalsy: true }).isURL().withMessage("La imagen debe ser una URL válida"),
  body("imagenPosicion").optional({ checkFalsy: true }).isString().trim().isLength({ max: 40 }).withMessage("La posición de la imagen es inválida"),

  // Habilidades: obligatorias, tienen que venir las 5 (Pasiva, Q, W, E, R)
  body("habilidades")
    .isArray({ min: 5 })
    .withMessage("El campeón necesita sus 5 habilidades: Pasiva, Q, W, E y R")
    .custom(validarHabilidadesCompletas),
  body("habilidades.*.nombre").trim().notEmpty().withMessage("Cada habilidad necesita un nombre"),
  body("habilidades.*.tipo").isIn(TIPOS_HABILIDAD_VALIDOS).withMessage("El tipo de habilidad debe ser Pasiva, Q, W, E o R"),
  body("habilidades.*.descripcion").trim().notEmpty().withMessage("Cada habilidad necesita una descripción"),
  body("habilidades.*.iconoUrl").optional({ checkFalsy: true }).isURL().withMessage("El icono de la habilidad debe ser una URL válida"),

  body("aspectos").optional().isArray().withMessage("Los aspectos deben ser una lista"),
  body("aspectos.*.nombre").if(body("aspectos").exists()).trim().notEmpty().withMessage("Cada aspecto necesita un nombre"),
  body("aspectos.*.imagenUrl").if(body("aspectos").exists()).trim().isURL().withMessage("Cada aspecto necesita una imagen válida"),
];

const actualizarChampionValidator = [
  body("nombre").optional().trim().isLength({ min: 2 }).withMessage("El nombre debe tener al menos 2 caracteres"),

  body("rolPrincipal").optional().trim().isIn(ROLES_VALIDOS).withMessage(`El rol debe ser uno de: ${ROLES_VALIDOS.join(", ")}`),

  body("region").optional().trim().notEmpty().withMessage("La región no puede estar vacía ").isIn(REGIONES_VALIDAS).withMessage(`La región debe ser una de: ${REGIONES_VALIDAS.join(", ")}`),

  body("dificultad").optional().isInt({ min: 1, max: 3 }).withMessage("La dificultad debe ser un número entre 1 y 3"),

  body("tipoDaño").optional().trim().isIn(TIPOS_DANIO_VALIDOS).withMessage(`El tipo de daño debe ser uno de: ${TIPOS_DANIO_VALIDOS.join(", ")}`),

  body("descripcion").optional().trim().isLength({ min: 20 }).withMessage("La descripción debe tener al menos 20 caracteres"),

  body("imagenUrl").optional({ checkFalsy: true }).isURL().withMessage("La imagen debe ser una URL válida"),
  body("imagenPosicion").optional({ checkFalsy: true }).isString().trim().isLength({ max: 40 }).withMessage("La posición de la imagen es inválida"),

  // En una actualización parcial no es obligatorio reenviar las habilidades,
  // pero si se mandan, tienen que seguir cumpliendo la regla de las 5.
  body("habilidades")
    .optional()
    .isArray({ min: 5 })
    .withMessage("El campeón necesita sus 5 habilidades: Pasiva, Q, W, E y R")
    .custom(validarHabilidadesCompletas),
  body("habilidades.*.nombre").if(body("habilidades").exists()).trim().notEmpty().withMessage("Cada habilidad necesita un nombre"),
  body("habilidades.*.tipo")
    .if(body("habilidades").exists())
    .isIn(TIPOS_HABILIDAD_VALIDOS)
    .withMessage("El tipo de habilidad debe ser Pasiva, Q, W, E o R"),
  body("habilidades.*.descripcion").if(body("habilidades").exists()).trim().notEmpty().withMessage("Cada habilidad necesita una descripción"),
  body("habilidades.*.iconoUrl").optional({ checkFalsy: true }).isURL().withMessage("El icono de la habilidad debe ser una URL válida"),

  body("aspectos").optional().isArray().withMessage("Los aspectos deben ser una lista"),
  body("aspectos.*.nombre").if(body("aspectos").exists()).trim().notEmpty().withMessage("Cada aspecto necesita un nombre"),
  body("aspectos.*.imagenUrl").if(body("aspectos").exists()).trim().isURL().withMessage("Cada aspecto necesita una imagen válida"),
];

const idValidator = [param("id").isMongoId().withMessage("El id proporcionado no es válido")];

module.exports = { crearChampionValidator, actualizarChampionValidator, idValidator };
