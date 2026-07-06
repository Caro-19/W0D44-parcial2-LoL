const comentarioService = require("../services/comentarioService");
const { asyncHandler } = require("../middlewares/errorHandler");

// Crear (comentario sobre un champion puntual)
const crearComentario = asyncHandler(async (req, res) => {
  const { championId } = req.params;

  const comentario = await comentarioService.crearComentario(championId, req.usuario._id, req.body);

  res.status(201).json({
    mensaje: "Comentario creado correctamente",
    comentario,
  });
});

// Leer (todos los comentarios de un champion)
const listarComentariosDeChampion = asyncHandler(async (req, res) => {
  const { championId } = req.params;

  const comentarios = await comentarioService.listarComentariosDeChampion(championId);

  res.json({
    total: comentarios.length,
    comentarios,
  });
});

// Leer (todos los comentarios del usuario logueado)
const listarMisComentarios = asyncHandler(async (req, res) => {
  const comentarios = await comentarioService.listarComentariosDeUsuario(req.usuario._id);

  res.json({
    total: comentarios.length,
    comentarios,
  });
});

// Leer (uno)
const obtenerComentario = asyncHandler(async (req, res) => {
  const comentario = await comentarioService.obtenerComentarioPorId(req.params.id);

  res.json({ comentario });
});

// Actualizar (solo el autor)
const actualizarComentario = asyncHandler(async (req, res) => {
  const comentario = await comentarioService.actualizarComentario(req.params.id, req.usuario._id, req.body);

  res.json({
    mensaje: "Comentario actualizado correctamente",
    comentario,
  });
});

// Eliminar (autor o admin)
const eliminarComentario = asyncHandler(async (req, res) => {
  await comentarioService.eliminarComentario(req.params.id, req.usuario);

  res.json({
    mensaje: "Comentario eliminado correctamente",
  });
});

const darMeGusta = asyncHandler(async (req, res) => {
  const comentario = await comentarioService.darMeGusta(req.params.id, req.usuario._id);

  res.json({
    mensaje: "Me gusta agregado correctamente",
    comentario,
  });
});

const darNoMeGusta = asyncHandler(async (req, res) => {
  const comentario = await comentarioService.darNoMeGusta(req.params.id, req.usuario._id);

  res.json({
    mensaje: "No me gusta agregado correctamente",
    comentario,
  });
});

module.exports = {
  crearComentario,
  listarComentariosDeChampion,
  listarMisComentarios,
  obtenerComentario,
  actualizarComentario,
  eliminarComentario,
  darMeGusta,
  darNoMeGusta,
};
