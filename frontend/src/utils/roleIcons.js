import tanque from "../assets/rol/tanque.avif";
import luchador from "../assets/rol/luchador.png";
import mago from "../assets/rol/mago.avif";
import tirador from "../assets/rol/tirador.avif";
import asesino from "../assets/rol/asesino.avif";
import apoyo from "../assets/rol/apoyo.avif";

// Mapea el nombre de rol (tal como viene del backend / ROLES) al ícono correspondiente.
const ROLE_ICONS = {
  Tanque: tanque,
  Luchador: luchador,
  Mago: mago,
  Tirador: tirador,
  Asesino: asesino,
  Soporte: apoyo,
};

export default ROLE_ICONS;
