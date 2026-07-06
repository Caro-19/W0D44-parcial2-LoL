const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const { registerValidator, loginValidator } = require("../validators/authValidators");
const validarCampos = require("../middlewares/validarCampos");

router.post("/register", registerValidator, validarCampos, register);
router.post("/login", loginValidator, validarCampos, login);

module.exports = router;
