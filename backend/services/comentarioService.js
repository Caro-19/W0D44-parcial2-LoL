const Comentario = require("../models/Comentario");
const Champion = require("../models/Champion");
const { ApiError } = require("./authService");

const crearComentario = async (championId, usuarioId, { texto, calificacion }) => {
  const champion = await Champion.findById(championId);

  if (!champion) {
    throw new ApiError(404, "Campeón no encontrado");
  }

  const comentario = new Comentario({
    texto,
    calificacion,
    usuario: usuarioId,
    champion: championId,
  });

  await comentario.save();
  return comentario.populate("usuario", "nombre email rol");
};

const listarComentariosDeChampion = async (championId) => {
  const champion = await Champion.findById(championId);

  if (!champion) {
    throw new ApiError(404, "Campeón no encontrado");
  }

  return Comentario.find({ champion: championId })
    .populate("usuario", "nombre email rol")
    .sort({ createdAt: -1 });
};

const listarComentariosDeUsuario = async (usuarioId) => {
  return Comentario.find({ usuario: usuarioId })
    .populate("champion", "nombre imagenUrl rolPrincipal")
    .sort({ createdAt: -1 });
};

const obtenerComentarioPorId = async (id) => {
  const comentario = await Comentario.findById(id).populate("usuario", "nombre email rol").populate("champion", "nombre");

  if (!comentario) {
    throw new ApiError(404, "Comentario no encontrado");
  }

  return comentario;
};

const actualizarComentario = async (id, usuarioId, datos) => {
  const comentario = await Comentario.findById(id);

  if (!comentario) {
    throw new ApiError(404, "Comentario no encontrado");
  }

  if (comentario.usuario.toString() !== usuarioId.toString()) {
    throw new ApiError(403, "No podés editar un comentario que no te pertenece");
  }

  Object.assign(comentario, datos);
  await comentario.save();

  return comentario.populate("usuario", "nombre email rol");
};

const eliminarComentario = async (id, usuario) => {
  const comentario = await Comentario.findById(id);

  if (!comentario) {
    throw new ApiError(404, "Comentario no encontrado");
  }

  const esDueño = comentario.usuario.toString() === usuario._id.toString();
  const esAdmin = usuario.rol === "admin";

  if (!esDueño && !esAdmin) {
    throw new ApiError(403, "No podés eliminar un comentario que no te pertenece");
  }

  await comentario.deleteOne();
  return comentario;
};

const darMeGusta = async (id, usuarioId) => {
  const comentario = await Comentario.findById(id);

  if(!comentario) {
    throw new ApiError(404, "Comentario no encontrado");
  }

  const yaTieneMeGusta = comentario.likes.some((idUsuario) => idUsuario.toString() === usuarioId.toString()
  );

  if(yaTieneMeGusta) {
  comentario.likes.pull(usuarioId);
  }else {
  comentario.likes.push(usuarioId);
  comentario.dislikes.pull(usuarioId);
  }

  await comentario.save();
  return comentario.populate("usuario", "nombre email rol");
};

const darNoMeGusta = async (id, usuarioId) => {
  const comentario = await Comentario.findById(id);

  if(!comentario) {
    throw new ApiError(404, "Comentario no encontrado");
  }

  const yaTieneNoMeGusta = comentario.dislikes.some((idUsuario) => idUsuario.toString() === usuarioId.toString()
  );

  if(yaTieneNoMeGusta) {
  comentario.dislikes.pull(usuarioId);
  }else {
  comentario.dislikes.push(usuarioId);
  comentario.likes.pull(usuarioId);
  }

  await comentario.save();
  return comentario.populate("usuario", "nombre email rol");
};

module.exports = {
  crearComentario,
  listarComentariosDeChampion,
  listarComentariosDeUsuario,
  obtenerComentarioPorId,
  actualizarComentario,
  eliminarComentario,
  darMeGusta,
  darNoMeGusta,
};