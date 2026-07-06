const mongoose = require("mongoose");

// Cada habilidad es Pasiva, Q, W, E o R (como en el juego real).
const habilidadSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    tipo: {
      type: String,
      required: true,
      enum: ["Pasiva", "Q", "W", "E", "R"],
    },
    descripcion: {
      type: String,
      required: true,
      trim: true,
    },
    iconoUrl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

// Un "aspecto" es una skin: nombre + imagen del splash art.
const aspectoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    imagenUrl: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const championSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    rolPrincipal: {
      type: String,
      required: true,
      enum: ["Tanque", "Luchador", "Mago", "Tirador", "Asesino", "Soporte"],
    },

    region: {
      type: String,
      required: true,
      trim: true,
    },

    dificultad: {
      type: Number,
      required: true,
      min: 1,
      max: 3,
    },

    tipoDaño: {
      type: String,
      required: true,
      enum: ["Fisico", "Magico", "Mixto"],
    },

    descripcion: {
      type: String,
      required: true,
      trim: true,
    },

    imagenUrl: {
      type: String,
      trim: true,
      default: "",
    },

    // Permite ajustar en qué parte de la imagen se centra el recorte del
    // hero de la página de detalle (formato CSS background-position, ej:
    // "center 30%"). Cada splash art tiene la cara del campeón en un lugar
    // distinto, así que no hay un valor único que funcione bien para todos.
    imagenPosicion: {
      type: String,
      trim: true,
      default: "center 30%",
    },

    // Obligatorias: un campeón real siempre tiene sus 5 habilidades
    // (Pasiva, Q, W, E, R). El validador de abajo exige que estén las 5.
    habilidades: {
      type: [habilidadSchema],
      required: true,
      validate: {
        validator: function (arr) {
          if (!arr || arr.length < 5) return false;
          const tipos = arr.map((h) => h.tipo);
          const requeridos = ["Pasiva", "Q", "W", "E", "R"];
          return requeridos.every((t) => tipos.includes(t));
        },
        message: "El campeón necesita sus 5 habilidades: Pasiva, Q, W, E y R",
      },
    },

    aspectos: {
      type: [aspectoSchema],
      default: [],
    },

    creadoPor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Champion", championSchema);