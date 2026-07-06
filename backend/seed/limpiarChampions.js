// Script para borrar TODOS los campeones de la base de datos.
// Útil para limpiar campeones cargados con una versión vieja del seed
// (por ejemplo, sin habilidades) antes de volver a correr championsSeed.js.
//
// Cómo correrlo (parado en la carpeta backend/):
//   node seed/limpiarChampions.js
//
// OJO: esto borra TODOS los documentos de la colección "champions".
// No toca usuarios ni comentarios. Es irreversible: no hay confirmación,
// así que asegurate de querer borrar todo antes de correrlo.

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/database");
const Champion = require("../models/Champion");

const run = async () => {
  await connectDB();

  const total = await Champion.countDocuments();

  if (total === 0) {
    console.log("No había ningún campeón cargado. Nada para borrar.");
  } else {
    await Champion.deleteMany({});
    console.log(`🗑️  Se borraron ${total} campeones.`);
  }

  await mongoose.connection.close();
};

run();
