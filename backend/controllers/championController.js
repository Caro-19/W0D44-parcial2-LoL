const championService = require("../services/championService");
const { asyncHandler } = require("../middlewares/errorHandler");

// CREATE
const crearChampion = asyncHandler(async (req, res) => {
  const champion = await championService.crearChampion(req.body, req.usuario._id);

  res.status(201).json({
    mensaje: "Campeón creado correctamente",
    champion,
  });
});

// READ (lista, con filtros opcionales por query string)
const listarChampions = asyncHandler(async (req, res) => {
  const { rolPrincipal, region } = req.query;

  const champions = await championService.listarChampions({ rolPrincipal, region });

  res.json({
    total: champions.length,
    champions,
  });
});

// READ (uno)
const obtenerChampion = asyncHandler(async (req, res) => {
  const champion = await championService.obtenerChampionPorId(req.params.id);

  res.json({ champion });
});

// UPDATE
const actualizarChampion = asyncHandler(async (req, res) => {
  const champion = await championService.actualizarChampion(req.params.id, req.body);

  res.json({
    mensaje: "Campeón actualizado correctamente",
    champion,
  });
});

// DELETE
const eliminarChampion = asyncHandler(async (req, res) => {
  await championService.eliminarChampion(req.params.id);

  res.json({
    mensaje: "Campeón eliminado correctamente",
  });
});

module.exports = {
  crearChampion,
  listarChampions,
  obtenerChampion,
  actualizarChampion,
  eliminarChampion,
};
