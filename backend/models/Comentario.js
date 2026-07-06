const mongoose = require("mongoose");

const comentarioSchema = new mongoose.Schema(
  {
    texto: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 500,
    },

    calificacion: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    champion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Champion",
      required: true,
    },

    likes: [
      {
       type: mongoose.Schema.Types.ObjectId,
       ref: "User",
       
      }
    ],

    dislikes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      }
    ],
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Comentario", comentarioSchema);
