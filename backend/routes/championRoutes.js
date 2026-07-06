const express = require("express");
const router = express.Router();

const {
  crearChampion,
  listarChampions,
  obtenerChampion,
  actualizarChampion,
  eliminarChampion,
} = require("../controllers/championController");

const {
  crearComentario,
  listarComentariosDeChampion,
} = require("../controllers/comentarioController");

const {
  crearChampionValidator,
  actualizarChampionValidator,
  idValidator,
} = require("../validators/championValidators");

const {
  crearComentarioValidator,
  championIdValidator,
} = require("../validators/comentarioValidators");

const validarCampos = require("../middlewares/validarCampos");
const verificarToken = require("../middlewares/authMiddleware");
const verificarAdmin = require("../middlewares/adminMiddleware");

// Recursos: Champions ---------------------------------------------------

// Públicas
router.get("/", listarChampions);
router.get("/:id", idValidator, validarCampos, obtenerChampion);

// Protegidas (solo admin gestiona el catálogo de campeones)
router.post("/", verificarToken, verificarAdmin, crearChampionValidator, validarCampos, crearChampion);
router.put("/:id", verificarToken, verificarAdmin, idValidator, actualizarChampionValidator, validarCampos, actualizarChampion);
router.delete("/:id", verificarToken, verificarAdmin, idValidator, validarCampos, eliminarChampion);

// Sub-recurso anidado: Comentarios de un Champion ------------------------

// Pública: ver comentarios de un campeón
router.get("/:championId/comentarios", championIdValidator, validarCampos, listarComentariosDeChampion);

// Protegida: cualquier usuario logueado puede comentar
router.post("/:championId/comentarios", verificarToken, crearComentarioValidator, validarCampos, crearComentario);

module.exports = router;
