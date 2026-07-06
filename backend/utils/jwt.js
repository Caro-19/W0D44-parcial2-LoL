const jwt = require("jsonwebtoken");

const generarJWT = (usuario) => {

    return jwt.sign(
        {
            id: usuario._id,
            email: usuario.email,
            rol: usuario.rol
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

};

module.exports = generarJWT;