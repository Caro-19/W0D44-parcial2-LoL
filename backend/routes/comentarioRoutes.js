const express = require("express");
const router = express.Router();

const {
  obtenerComentario,
  actualizarComentario,
  eliminarComentario,
  darMeGusta,
  darNoMeGusta,
  listarMisComentarios,
} = require("../controllers/comentarioController");

const {
  actualizarComentarioValidator,
  idValidator,
} = require("../validators/comentarioValidators");

const validarCampos = require("../middlewares/validarCampos");
const verificarToken = require("../middlewares/authMiddleware");

// Protegida: comentarios del usuario logueado (debe ir antes de "/:id")
router.get("/mios", verificarToken, listarMisComentarios);

// Pública
router.get("/:id", idValidator, validarCampos, obtenerComentario);

// Protegidas (solo el autor puede editar / autor o admin puede borrar)
router.put("/:id", verificarToken, actualizarComentarioValidator, validarCampos, actualizarComentario);

router.delete("/:id", verificarToken, idValidator, validarCampos, eliminarComentario);

// Protegidas (cualquier usuario puede dar me gusta o no me gusta)
router.post("/:id/like", verificarToken, idValidator, validarCampos, darMeGusta);

router.post("/:id/dislike", verificarToken, idValidator, validarCampos, darNoMeGusta);
module.exports = router;
