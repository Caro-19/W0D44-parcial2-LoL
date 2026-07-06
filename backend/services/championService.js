const Champion = require("../models/Champion");
const { ApiError } = require("./authService");

const crearChampion = async (datos, usuarioId) => {
  const champion = new Champion({
    ...datos,
    creadoPor: usuarioId,
  });

  await champion.save();
  return champion;
};

const listarChampions = async (filtros = {}) => {
  const query = {};

  if (filtros.rolPrincipal) query.rolPrincipal = filtros.rolPrincipal;
  if (filtros.region) query.region = filtros.region;

  return Champion.find(query).populate("creadoPor", "nombre email").sort({ createdAt: -1 });
};

const obtenerChampionPorId = async (id) => {
  const champion = await Champion.findById(id).populate("creadoPor", "nombre email");

  if (!champion) {
    throw new ApiError(404, "Campeón no encontrado");
  }

  return champion;
};

const actualizarChampion = async (id, datos) => {
  const champion = await Champion.findByIdAndUpdate(id, datos, {
    returnDocument: "after",
    runValidators: true,
  });

  if (!champion) {
    throw new ApiError(404, "Campeón no encontrado");
  }

  return champion;
};

const eliminarChampion = async (id) => {
  const champion = await Champion.findByIdAndDelete(id);

  if (!champion) {
    throw new ApiError(404, "Campeón no encontrado");
  }

  return champion;
};

module.exports = {
  crearChampion,
  listarChampions,
  obtenerChampionPorId,
  actualizarChampion,
  eliminarChampion,
};
