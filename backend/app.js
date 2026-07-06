require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Rutas
const authRoutes = require("./routes/authRoutes");
const championRoutes = require("./routes/championRoutes");
const comentarioRoutes = require("./routes/comentarioRoutes");

// Middlewares
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "API League of Legends funcionando correctamente",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/champions", championRoutes);
app.use("/api/comentarios", comentarioRoutes);

// 404 - ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    mensaje: "Recurso no encontrado",
  });
});

// Manejo global de errores (siempre al final)
app.use(errorHandler);

module.exports = app;
