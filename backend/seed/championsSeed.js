// Script para cargar de una sola vez un lote de campeones reales de League
// of Legends en la base de datos, en vez de tener que cargarlos uno por uno
// a mano desde el panel de admin.
//
// Cómo correrlo (parado en la carpeta backend/):
//   node seed/championsSeed.js
//
// Requisitos:
//   - Tu .env con MONGO_URI tiene que estar configurado y accesible.
//   - Tiene que existir al menos un usuario en la base (te registrás una
//     vez desde la app, con ese usuario alcanza). El script usa el primer
//     admin que encuentre como "creadoPor"; si no hay ningún admin, usa el
//     primer usuario que exista.
//   - Los campeones que ya existan (mismo nombre) se saltean, así podés
//     correr el script varias veces sin duplicar nada.
//
// Las imágenes vienen del CDN público de Riot (Data Dragon), que es el
// mismo que usan miles de proyectos de fans y herramientas de terceros
// para mostrar splash arts de campeones.
//
// Las habilidades son obligatorias en el modelo (Pasiva, Q, W, E, R), así
// que cada campeón de acá abajo ya las trae completas.

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/database");
const Champion = require("../models/Champion");
const User = require("../models/User");

const splash = (key) => `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${key}_0.jpg`;

// Arma el array de 5 habilidades a partir de 5 pares [nombre, descripcion],
// siempre en el orden Pasiva, Q, W, E, R.
const kit = (pasiva, q, w, e, r) => {
  const tipos = ["Pasiva", "Q", "W", "E", "R"];
  return [pasiva, q, w, e, r].map(([nombre, descripcion], i) => ({
    nombre,
    tipo: tipos[i],
    descripcion,
  }));
};

const champions = [
  {
    nombre: "Ahri",
    rolPrincipal: "Mago",
    region: "Ionia",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion:
      "Un espíritu zorro de nueve colas que se alimenta de la esencia vital de quienes caen ante ella, en su búsqueda por recuperar su propia humanidad.",
    imagenUrl: splash("Ahri"),
    habilidades: kit(
      ["Esencia Robada", "Sus ataques y hechizos absorben esencia vital, curándola al golpear varios objetivos."],
      ["Orbe Encantador", "Lanza un orbe que daña de ida y de vuelta al viajar en línea recta."],
      ["Fuego Fatuo", "Libera tres espíritus de fuego que persiguen a los enemigos cercanos."],
      ["Encanto", "Encanta a un enemigo en un cono, atrayéndolo hacia ella y aturdiéndolo brevemente."],
      ["Salto Espiritual", "Se desplaza una corta distancia y dispara ráfagas de energía; puede repetirse hasta 3 veces."]
    ),
  },
  {
    nombre: "Akali",
    rolPrincipal: "Asesino",
    region: "Ionia",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "Una ninja renegada que abandonó la orden Kinkou para vengar a su pueblo por su cuenta, moviéndose entre las sombras con letal precisión.",
    imagenUrl: splash("Akali"),
    habilidades: kit(
      ["Sendero del Asesino", "Acumula energía con sus hechizos que potencia su siguiente ataque básico."],
      ["Cinco Filos", "Lanza un abanico de cuchillas en una dirección, dañando a quienes atraviesa."],
      ["Velo Crepuscular", "Crea una nube de humo que le otorga invisibilidad mientras permanece dentro."],
      ["Salto Shuriken", "Arroja un kunai y se lanza hacia donde impacta, dañando a los enemigos en el camino."],
      ["Ejecución Perfecta", "Se lanza hacia un enemigo y, si vuelve a usarla, remata con un corte que puede ser letal."]
    ),
  },
  {
    nombre: "Amumu",
    rolPrincipal: "Tanque",
    region: "Shurima",
    dificultad: 1,
    tipoDaño: "Magico",
    descripcion: "Una momia pequeña y solitaria maldecida hace siglos, que vaga por Runaterra buscando un amigo sin saber que su sola presencia entristece a quienes la rodean.",
    imagenUrl: splash("Amumu"),
    habilidades: kit(
      ["Maldición del Triste Mumu", "Los enemigos golpeados por sus habilidades quedan marcados y reciben más daño mágico."],
      ["Vendaje Sujetador", "Lanza un vendaje que engancha al primer enemigo golpeado y lo atrae hacia él."],
      ["Aura de Desesperación", "Emana un aura que inflige daño mágico continuo a los enemigos cercanos."],
      ["Envoltura de Vendas", "Envuelve a los enemigos cercanos en vendas, reduciendo su armadura durante un tiempo."],
      ["Lágrimas del Mumu Triste", "Golpea el suelo provocando una explosión que aturde a todos los enemigos cercanos."]
    ),
  },
  {
    nombre: "Annie",
    rolPrincipal: "Mago",
    region: "Noxus",
    dificultad: 1,
    tipoDaño: "Magico",
    descripcion: "Una niña con un don peligroso para la piromancia, que recorre los bosques de Noxus junto a Tibbers, su oso de peluche convertido en bestia ardiente.",
    imagenUrl: splash("Annie"),
    habilidades: kit(
      ["Piromanía", "Cada cuatro hechizos lanzados, el siguiente aturde automáticamente al objetivo."],
      ["Incineración", "Lanza una bola de fuego que explota al impactar, dañando el área."],
      ["Onda Expansiva Infernal", "Libera una ola de fuego en cono que empuja hacia atrás a los enemigos."],
      ["Escudo Molotov", "Se protege con un escudo y quema a los enemigos que la rodean."],
      ["Invocar: ¡Tibbers!", "Convoca a su oso Tibbers, que ataca a los enemigos cercanos y quema el suelo."]
    ),
  },
  {
    nombre: "Ashe",
    rolPrincipal: "Tirador",
    region: "Freljord",
    dificultad: 1,
    tipoDaño: "Fisico",
    descripcion: "La Señora del Arco Helado, heredera de una tribu del Freljord, que confía más en la estrategia y la unidad de su pueblo que en la fuerza bruta.",
    imagenUrl: splash("Ashe"),
    habilidades: kit(
      ["Foco Frío", "Sus golpes críticos ralentizan a los enemigos en vez de infligir daño extra."],
      ["Lluvia de Flechas", "Dispara una andanada de flechas heladas que ralentizan un área."],
      ["Ojo de Águila", "Revela una zona lejana del mapa durante unos segundos."],
      ["Flecha Volátil", "Su siguiente ataque vuela más lejos y ralentiza al objetivo."],
      ["Flecha de Cristal Encantada", "Dispara una flecha a gran distancia que aturde y daña según lo lejos que viaje."]
    ),
  },
  {
    nombre: "Darius",
    rolPrincipal: "Luchador",
    region: "Noxus",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "La Mano de Noxus, un general temido que cree que el imperio solo puede crecer a través de la fuerza y el sacrificio de los débiles.",
    imagenUrl: splash("Darius"),
    habilidades: kit(
      ["Sangre Estigia", "Sus golpes aplican sangrado acumulable; si el objetivo muere con varias marcas, se cura."],
      ["Descuartizar", "Gira su hacha dañando más a los enemigos que estén más lejos del centro."],
      ["Golpe Devastador", "Su siguiente ataque inflige daño extra y lo cura según el sangrado acumulado en el objetivo."],
      ["Tirón de Guadaña", "Arrastra hacia sí a los enemigos golpeados por el filo de su hacha."],
      ["Decapitación Noxiana", "Ataque que ejecuta a los enemigos con poca vida; si logra el remate, reinicia su tiempo de reutilización."]
    ),
  },
  {
    nombre: "Diana",
    rolPrincipal: "Luchador",
    region: "Targon",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Una sacerdotisa exiliada del Monte Targon que abrazó el poder de la luna, enfrentada eternamente a los seguidores del sol.",
    imagenUrl: splash("Diana"),
    habilidades: kit(
      ["Odio Lunar", "Sus ataques básicos golpean también a los enemigos cercanos al objetivo."],
      ["Hoz Creciente", "Golpea en un arco frente a ella, dañando a todos los enemigos alcanzados."],
      ["Zona Cero", "Orbes lunares orbitan a su alrededor, ralentizando a los enemigos que atraviesan."],
      ["Impulso Lunar", "Se lanza hacia un enemigo o estructura marcada, atravesándola."],
      ["Cólera Lunar", "Atrae hacia sí a los enemigos cercanos y detona una explosión de energía lunar."]
    ),
  },
  {
    nombre: "Ezreal",
    rolPrincipal: "Tirador",
    region: "Piltover",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Un explorador autodidacta de Piltover que prefiere resolver los problemas activando reliquias mágicas antes de leer sus advertencias.",
    imagenUrl: splash("Ezreal"),
    habilidades: kit(
      ["Ascenso", "Cada hechizo que impacta a un enemigo le otorga velocidad de ataque durante unos segundos."],
      ["Disparo Místico", "Dispara un proyectil de energía en línea recta que daña al primer objetivo golpeado."],
      ["Golpe Arcano de Ensueño", "Lanza una hoja giratoria que también cura al aliado con menos vida que atraviesa."],
      ["Parpadeo Arcano", "Se teletransporta una corta distancia en la dirección elegida."],
      ["Trueno Definitivo", "Dispara un rayo de energía que atraviesa todo el mapa dañando a los enemigos en su camino."]
    ),
  },
  {
    nombre: "Fiora",
    rolPrincipal: "Luchador",
    region: "Demacia",
    dificultad: 3,
    tipoDaño: "Fisico",
    descripcion: "La mejor espadachina de Demacia, obsesionada con el honor del duelo y con restaurar el nombre de su familia caída en desgracia.",
    imagenUrl: splash("Fiora"),
    habilidades: kit(
      ["Duelista", "Revela puntos vitales en los enemigos cercanos; golpearlos otorga velocidad de movimiento y la cura."],
      ["Estocada", "Se lanza hacia un punto vital cercano, infligiendo daño al llegar."],
      ["Estocada de Réplica", "Bloquea el próximo ataque o hechizo enemigo y responde con un contragolpe."],
      ["Salto de Esgrima", "Atraviesa a un enemigo con un salto, dejando una marca en su antigua posición."],
      ["Gran Desafío", "Invoca una zona que la cura con el tiempo y ralentiza a los enemigos dentro de ella."]
    ),
  },
  {
    nombre: "Garen",
    rolPrincipal: "Tanque",
    region: "Demacia",
    dificultad: 1,
    tipoDaño: "Fisico",
    descripcion: "Un orgulloso miembro de la Guardia de la Ciudad de Demacia, tan resistente como su fe inquebrantable en la justicia de su reino.",
    imagenUrl: splash("Garen"),
    habilidades: kit(
      ["Perseverancia", "Regenera una gran cantidad de vida si pasa unos segundos sin recibir daño."],
      ["Decisión", "Gira su espada silenciando y dañando a los enemigos a su alrededor."],
      ["Coraje", "Se protege con un escudo que reduce el daño recibido durante unos segundos."],
      ["Juicio", "Gira rápidamente su espada varias veces, dañando a los enemigos cercanos."],
      ["Justicia Demaciana", "Concentra su fuerza y ataca con un golpe cuyo daño aumenta cuanta menos vida le queda al objetivo."]
    ),
  },
  {
    nombre: "Irelia",
    rolPrincipal: "Luchador",
    region: "Ionia",
    dificultad: 3,
    tipoDaño: "Fisico",
    descripcion: "Una guerrera ioniana capaz de controlar cuchillas de acero con la mente, forjada por la guerra en una defensora implacable de su tierra.",
    imagenUrl: splash("Irelia"),
    habilidades: kit(
      ["Encanto de Hoja", "Sus ataques marcan a los enemigos; la tercera marca aplica daño verdadero adicional y la cura."],
      ["Filo del Destino", "Lanza una cuchilla que puede usar como punto de apoyo para desplazarse hacia ella."],
      ["Defensa de Loto Blanco", "Convoca cuchillas que bloquean un proyectil enemigo y protegen la zona."],
      ["Baile del Loto", "Se rodea de cuchillas que dañan a los enemigos cercanos repetidamente."],
      ["Espíritu Vengador", "Lanza varias cuchillas que atraen hacia sí a los enemigos marcados."]
    ),
  },
  {
    nombre: "Janna",
    rolPrincipal: "Soporte",
    region: "Zaun",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Un espíritu del viento que los habitantes más pobres de Zaun invocan como protectora, capaz de calmar tormentas o desatarlas contra sus enemigos.",
    imagenUrl: splash("Janna"),
    habilidades: kit(
      ["Espíritu Errante", "Gana velocidad de movimiento adicional mientras se desplaza cerca de aliados."],
      ["Ráfaga Rota", "Invoca un tornado que daña y lanza por los aires a los enemigos en su camino."],
      ["Ojo de la Tormenta", "Protege a un aliado con un escudo y le otorga velocidad de ataque."],
      ["Viento en Contra", "Ralentiza a los enemigos frente a ella y reduce el daño de los proyectiles entrantes."],
      ["Vendaval", "Empuja hacia atrás a todos los enemigos cercanos y cura a los aliados alrededor."]
    ),
  },
  {
    nombre: "Jinx",
    rolPrincipal: "Tirador",
    region: "Zaun",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "Una criminal caótica de Zaun que encuentra pura felicidad en la destrucción, armada con un arsenal tan variado como impredecible.",
    imagenUrl: splash("Jinx"),
    habilidades: kit(
      ["Sobre-marcha", "Gana velocidad de movimiento y de ataque al participar en una muerte enemiga."],
      ["Cambio de Arma", "Alterna entre su ametralladora, rápida pero de corto alcance, y su lanzacohetes de área."],
      ["Zap!", "Dispara una descarga que ralentiza y revela al primer enemigo golpeado."],
      ["Súper Mega Bomba Muerte", "Lanza una granada que rebota y explota, dañando en área."],
      ["Cohete Fuegoartificial", "Dispara un cohete de largo alcance que inflige más daño cuanta menos vida tenga el objetivo."]
    ),
  },
  {
    nombre: "Katarina",
    rolPrincipal: "Asesino",
    region: "Noxus",
    dificultad: 3,
    tipoDaño: "Fisico",
    descripcion: "Una asesina noxiana de sangre noble que se mueve por el campo de batalla a la velocidad de sus propias dagas.",
    imagenUrl: splash("Katarina"),
    habilidades: kit(
      ["Voracidad", "Reduce drásticamente el tiempo de reutilización de sus habilidades cuando un campeón cercano muere."],
      ["Bola de Cuchillos", "Lanza dagas que rebotan entre los enemigos cercanos."],
      ["Danza Macabra", "Se lanza sobre un objetivo apuñalándolo varias veces."],
      ["Daga Sombría", "Arroja una daga que puede recuperar luego teletransportándose hasta su posición."],
      ["Muerte Repentina", "Lanza una lluvia de dagas hacia todos los enemigos marcados a su alrededor."]
    ),
  },
  {
    nombre: "Leona",
    rolPrincipal: "Tanque",
    region: "Targon",
    dificultad: 1,
    tipoDaño: "Magico",
    descripcion: "Una guerrera solar del Monte Targon, elegida para portar el Escudo del Amanecer y hacer retroceder a las sombras dondequiera que aparezcan.",
    imagenUrl: splash("Leona"),
    habilidades: kit(
      ["Ataque Solar", "Marca a los enemigos con luz solar; sus aliados hacen daño extra a los objetivos marcados."],
      ["Destello del Escudo", "Golpea con su escudo aturdiendo al primer enemigo alcanzado."],
      ["Disco Solar de Ecos", "Genera un anillo de energía que daña con el tiempo a los enemigos dentro."],
      ["Erupción de Cero", "Dispara un rayo de luz en línea que ralentiza a los enemigos golpeados."],
      ["Amanecer Radiante", "Tras un breve retraso, hace explotar luz solar en un área causando daño masivo."]
    ),
  },
  {
    nombre: "Lux",
    rolPrincipal: "Mago",
    region: "Demacia",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Una noble demaciana con el don de manipular la luz, que oculta su magia por miedo a cómo su reino trata a quienes la poseen.",
    imagenUrl: splash("Lux"),
    habilidades: kit(
      ["Iluminación", "Sus hechizos marcan a los enemigos; el siguiente golpe sobre ellos inflige daño adicional."],
      ["Prisión de Luz", "Lanza un orbe de luz que raíza al primer enemigo alcanzado."],
      ["Escudo Prismático", "Protege a un aliado con un escudo o daña a un enemigo si no hay aliados cerca."],
      ["Onda de Luz Cegadora", "Dispara un rayo que rebota una vez, dañando y cegando a los enemigos que toca."],
      ["Chispa Final", "Dispara un potente rayo de luz que atraviesa a todos los enemigos en línea recta."]
    ),
  },
  {
    nombre: "Malphite",
    rolPrincipal: "Tanque",
    region: "Shurima",
    dificultad: 1,
    tipoDaño: "Magico",
    descripcion: "Un elemental de roca despertado tras siglos de inactividad, que se mueve con la paciencia y el peso de la propia montaña.",
    imagenUrl: splash("Malphite"),
    habilidades: kit(
      ["Piel de Granito", "Gana un escudo basado en su vida máxima cuando no ha recibido daño recientemente."],
      ["Puños de Piedra", "Su próximo ataque golpea con más fuerza y lanza por los aires al objetivo."],
      ["Terreno Rocoso", "Gana armadura y velocidad de movimiento durante un tiempo."],
      ["Escudo de Tierra", "Genera una onda expansiva que ralentiza y daña a los enemigos cercanos."],
      ["Fisura Sísmica", "Se lanza hacia un punto lejano, dañando y lanzando por los aires a los enemigos en su camino."]
    ),
  },
  {
    nombre: "Master Yi",
    rolPrincipal: "Asesino",
    region: "Ionia",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "El último maestro del Camino de Wuju, que corta a través de sus enemigos con una velocidad que roza lo sobrenatural.",
    imagenUrl: splash("MasterYi"),
    habilidades: kit(
      ["Doble Filo", "Cada dos ataques básicos alterna entre infligir daño extra y ganar velocidad de ataque."],
      ["Golpe Alfa", "Se vuelve intargeteable un instante mientras golpea a varios enemigos cercanos."],
      ["Meditación", "Se cura con el tiempo y reduce el daño que recibe mientras el efecto está activo."],
      ["Voluntad del Guerrero", "Gana velocidad de ataque, de movimiento y resistencia al control de masas."],
      ["Velocidad Suprema", "Aumenta enormemente su velocidad de movimiento y reduce el tiempo de reutilización de sus habilidades al golpear campeones."]
    ),
  },
  {
    nombre: "Nasus",
    rolPrincipal: "Luchador",
    region: "Shurima",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "Un antiguo guardián con cabeza de chacal que custodió el conocimiento de un imperio caído y ahora acumula poder con cada golpe.",
    imagenUrl: splash("Nasus"),
    habilidades: kit(
      ["Vida Robada", "Cura una parte del daño que inflige con sus ataques básicos."],
      ["Golpe Marchito", "Ataque que inflige daño extra y, si remata a un enemigo, aumenta su poder para siempre."],
      ["Aullido del Yermo", "Provoca miedo en un enemigo cercano, haciéndolo huir sin control."],
      ["Vigor Feral", "Gana velocidad de ataque y de movimiento durante un tiempo."],
      ["Furia del Yermo", "Se vuelve más grande y poderoso, ganando vida y daño extra según los enemigos golpeados."]
    ),
  },
  {
    nombre: "Rammus",
    rolPrincipal: "Tanque",
    region: "Shurima",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "Un armadillo blindado que rueda por Shurima envuelto en un caparazón casi indestructible, tan temido como incomprendido.",
    imagenUrl: splash("Rammus"),
    habilidades: kit(
      ["Rodada Espinosa", "Su caparazón refleja parte del daño de los ataques básicos que recibe."],
      ["Bola de Poder", "Se enrosca y acelera en una dirección, aumentando su velocidad hasta chocar con un enemigo."],
      ["Provocación", "Obliga a un enemigo cercano a atacarlo durante un tiempo."],
      ["Refugio", "Gana resistencias mágica y física durante unos segundos."],
      ["Terremoto", "Golpea el suelo repetidamente, dañando a todos los enemigos a su alrededor."]
    ),
  },
  {
    nombre: "Riven",
    rolPrincipal: "Luchador",
    region: "Noxus",
    dificultad: 3,
    tipoDaño: "Fisico",
    descripcion: "Una exiliada del ejército noxiano que carga con el peso de una espada rota y de las decisiones que tomó en nombre de la guerra.",
    imagenUrl: splash("Riven"),
    habilidades: kit(
      ["Ruina", "Sus habilidades acumulan carga que potencia su siguiente ataque básico."],
      ["Corte de Cinta Rota", "Golpea tres veces seguidas hacia adelante, pudiendo desplazarse levemente con cada corte."],
      ["Emisario de Guerra", "Bloquea el próximo golpe recibido y lanza por los aires a los enemigos cercanos."],
      ["Terremoto de Hoja Rota", "Se impulsa hacia adelante atravesando enemigos en su camino."],
      ["Viento de Rechazo", "Su espada rota se recompone brevemente, potenciando sus siguientes golpes con una onda expansiva final."]
    ),
  },
  {
    nombre: "Sona",
    rolPrincipal: "Soporte",
    region: "Demacia",
    dificultad: 1,
    tipoDaño: "Magico",
    descripcion: "Una virtuosa muda que se comunica únicamente a través de la música de su instrumento, capaz de inspirar a sus aliados o silenciar a sus rivales.",
    imagenUrl: splash("Sona"),
    habilidades: kit(
      ["Poder de la Canción", "Sus ataques básicos aplican un efecto extra según el último acorde que haya tocado."],
      ["Himno de Valor", "Inflige daño en área y potencia el próximo ataque de un aliado cercano."],
      ["Aria de Persistencia", "Cura a un aliado y le otorga velocidad de movimiento durante un tiempo."],
      ["Canción de Celeridad", "Otorga velocidad de movimiento a sí misma y a los aliados cercanos."],
      ["Crescendo", "Obliga a los enemigos en un área a quedar aturdidos durante unos segundos."]
    ),
  },
  {
    nombre: "Soraka",
    rolPrincipal: "Soporte",
    region: "Runaterra",
    dificultad: 1,
    tipoDaño: "Magico",
    descripcion: "Una celestial que renunció a la inmortalidad entre las estrellas para curar las heridas del mundo mortal, sin importar el costo personal.",
    imagenUrl: splash("Soraka"),
    habilidades: kit(
      ["Restauración Salvaje", "Se cura a sí misma cada vez que cura a un aliado que no sea ella."],
      ["Estrella Fugaz", "Lanza una estrella que inflige más daño cuanto más lejos viaja."],
      ["Infusión Astral", "Cura a un aliado a cambio de una parte de su propia vida."],
      ["Equinoccio", "Crea una zona que silencia y, tras un momento, raíza a los enemigos dentro."],
      ["Deseo", "Cura a todos los aliados del equipo sin importar la distancia."]
    ),
  },
  {
    nombre: "Teemo",
    rolPrincipal: "Tirador",
    region: "Bandle City",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Un explorador yordle diminuto tan entusiasta como letal, que esconde trampas venenosas allí donde menos se las espera.",
    imagenUrl: splash("Teemo"),
    habilidades: kit(
      ["Camuflaje de Guerrilla", "Se vuelve invisible después de permanecer quieto unos segundos."],
      ["Dardo Cegador", "Dispara un dardo que ciega al enemigo golpeado, impidiéndole atacar con precisión."],
      ["Correteo del Bosque", "Gana velocidad de movimiento adicional durante un tiempo."],
      ["Disparo Tóxico", "Sus ataques básicos envenenan al objetivo, dañándolo con el tiempo."],
      ["Trampas Explosivas", "Coloca hongos venenosos ocultos que explotan y ralentizan a quien los pise."]
    ),
  },
  {
    nombre: "Thresh",
    rolPrincipal: "Soporte",
    region: "Islas Sombrías",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Un carcelero espectral que colecciona las almas de sus víctimas en una linterna, disfrutando cada segundo de su sufrimiento eterno.",
    imagenUrl: splash("Thresh"),
    habilidades: kit(
      ["Cosechador de Almas", "Recoge las almas de los enemigos que mueren cerca, ganando armadura o poder según quién muera."],
      ["Gancho de la Muerte", "Lanza una cadena que engancha al primer enemigo golpeado y lo atrae hacia él."],
      ["Linterna del Alma", "Arroja su linterna; los aliados pueden usarla para teletransportarse hasta él."],
      ["Fluir", "Golpea con su capa empujando o atrayendo a los enemigos según la dirección."],
      ["El Cielo se Abre", "Invoca una fila de prisiones espectrales que ralentizan y bloquean el paso de los enemigos."]
    ),
  },
  {
    nombre: "Tristana",
    rolPrincipal: "Tirador",
    region: "Bandle City",
    dificultad: 1,
    tipoDaño: "Fisico",
    descripcion: "Una joven yordle que se escapó de su hogar para demostrar que el tamaño no determina el coraje, armada con un cañón tan grande como ella.",
    imagenUrl: splash("Tristana"),
    habilidades: kit(
      ["Estallido Explosivo", "Cada tercer ataque básico inflige daño mágico adicional."],
      ["Bala Rápida", "Aumenta temporalmente el alcance de sus ataques básicos."],
      ["Salto de Cañón", "Salta sobre un objetivo, dañando y lanzando por los aires a los enemigos donde aterriza."],
      ["Barril de Pólvora", "Coloca un barril explosivo en un enemigo o estructura que detona tras un tiempo."],
      ["Disparo Bomba", "Dispara un proyectil que empuja hacia atrás al objetivo; el retroceso aumenta con las cargas de barriles acumuladas."]
    ),
  },
  {
    nombre: "Vayne",
    rolPrincipal: "Tirador",
    region: "Demacia",
    dificultad: 3,
    tipoDaño: "Fisico",
    descripcion: "Una cazadora nocturna que persigue criaturas mágicas y monstruos por toda Runaterra desde que perdió a su familia en un ataque demoníaco.",
    imagenUrl: splash("Vayne"),
    habilidades: kit(
      ["Cazadora Nocturna Silenciosa", "Cada tercer ataque inflige daño verdadero adicional basado en la vida del objetivo."],
      ["Estaca de Roble", "Se lanza atravesando a un enemigo, dañándolo al pasar."],
      ["Trampa de Cazador", "Coloca una trampa invisible que raíza al primer enemigo que la activa."],
      ["Deslumbramiento Perturbador", "Empuja hacia atrás a un enemigo; si golpea contra terreno, queda aturdido."],
      ["Ojo Final", "Se vuelve invisible brevemente y gana velocidad de ataque tras golpear a un campeón enemigo."]
    ),
  },
  {
    nombre: "Vi",
    rolPrincipal: "Luchador",
    region: "Zaun",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "Una ex convicta de los bajos fondos de Zaun que ahora usa un par de guanteletes hidráulicos para imponer su propia idea de justicia.",
    imagenUrl: splash("Vi"),
    habilidades: kit(
      ["Voluntad de Hierro", "Gana un escudo tras aturdir o inmovilizar a un enemigo."],
      ["Puño Volador", "Carga un puñetazo que, cuanto más tiempo se mantiene cargado, más lejos y fuerte golpea."],
      ["Guanteletes Rotos", "Sus ataques reducen la armadura del objetivo golpeado."],
      ["Explosión de Asalto", "Golpea el suelo a su alrededor, dañando y empujando a los enemigos cercanos."],
      ["Golpe Asegurador", "Se lanza hacia un campeón enemigo atravesando el terreno y lo golpea al llegar, empujando a los rivales cercanos."]
    ),
  },
  {
    nombre: "Warwick",
    rolPrincipal: "Luchador",
    region: "Zaun",
    dificultad: 1,
    tipoDaño: "Fisico",
    descripcion: "Un experimento fallido convertido en bestia, que ahora sigue el rastro de sangre de los criminales más despiadados de Zaun.",
    imagenUrl: splash("Warwick"),
    habilidades: kit(
      ["Sed de Sangre Eterna", "Sus ataques lo curan, con más fuerza cuanta menos vida tenga el enemigo golpeado."],
      ["Mordisco Sangriento", "Muerde a un enemigo cercano, dañándolo y curándose a sí mismo."],
      ["Percepción de Sangre", "Revela a los enemigos con poca vida cercanos y gana velocidad al perseguirlos."],
      ["Aullido Suprimente", "Provoca miedo en los enemigos frente a él, haciéndolos huir."],
      ["Cacería Infinita", "Se lanza hacia un campeón enemigo lejano, volviéndose imparable y suprimiéndolo brevemente al llegar."]
    ),
  },
  {
    nombre: "Yasuo",
    rolPrincipal: "Luchador",
    region: "Ionia",
    dificultad: 3,
    tipoDaño: "Fisico",
    descripcion: "Un espadachín ioniano condenado por un crimen que no cometió, que ahora vive como fugitivo dominando el viento con cada corte.",
    imagenUrl: splash("Yasuo"),
    habilidades: kit(
      ["Camino del Guerrero", "Acumula un escudo mientras se mueve, y su probabilidad de golpe crítico se duplica."],
      ["Estocada de Acero", "Ataca en línea; si el enemigo está en el aire, lo mantiene suspendido."],
      ["Muro de Viento", "Crea una barrera que bloquea todos los proyectiles enemigos durante unos segundos."],
      ["Barrido Fulminante", "Se desplaza atravesando a un enemigo, dañándolo al pasar."],
      ["Ojo de la Tormenta", "Golpea a todos los enemigos suspendidos en el aire cercanos, lanzándolos hacia atrás."]
    ),
  },
  {
    nombre: "Zed",
    rolPrincipal: "Asesino",
    region: "Ionia",
    dificultad: 2,
    tipoDaño: "Fisico",
    descripcion: "El maestro de una nueva orden ninja que abrazó las artes prohibidas de la sombra para proteger a Ionia a cualquier costo.",
    imagenUrl: splash("Zed"),
    habilidades: kit(
      ["Contacto con la Sombra", "Su primer ataque tras usar una habilidad inflige daño adicional."],
      ["Golpe Sombrío", "Lanza shurikens que atraviesan enemigos y dejan una sombra en su posición final."],
      ["Deslizamiento Umbrío", "Se desplaza dejando una sombra viviente con la que puede intercambiar posición."],
      ["Corte Sombrío", "Gira su espada dañando a los enemigos cercanos; su sombra repite el golpe."],
      ["Muerte Marcada", "Se lanza detrás de un enemigo marcándolo; tras un momento, todo el daño infligido se repite de golpe."]
    ),
  },
  {
    nombre: "Ziggs",
    rolPrincipal: "Mago",
    region: "Zaun",
    dificultad: 2,
    tipoDaño: "Magico",
    descripcion: "Un yordle obsesionado con los explosivos que resuelve prácticamente cualquier problema con suficiente pólvora mágica.",
    imagenUrl: splash("Ziggs"),
    habilidades: kit(
      ["Detonante a Corta Distancia", "Inflige daño adicional a estructuras con sus habilidades."],
      ["Petardeo", "Lanza una bomba que rebota antes de explotar, dañando en área."],
      ["Carga Satchel", "Lanza un explosivo que puede usar para empujar enemigos o impulsarse a sí mismo."],
      ["Bombas Trampa de Fragmentación", "Coloca una línea de minas que ralentizan a quien las detona."],
      ["MEGA Inferno Bomb", "Lanza una bomba gigante a gran distancia que inflige un daño masivo en área."]
    ),
  },
];

const run = async () => {
  await connectDB();

  // Buscamos un usuario para asignar como "creadoPor" (el schema lo pide
  // obligatorio). Preferimos un admin; si no hay ninguno, el primero que haya.
  const autor = (await User.findOne({ rol: "admin" })) || (await User.findOne());

  if (!autor) {
    console.error("❌ No hay ningún usuario en la base. Registrate una vez desde la app y volvé a correr este script.");
    await mongoose.connection.close();
    process.exit(1);
  }

  let creados = 0;
  let salteados = 0;

  for (const datos of champions) {
    const yaExiste = await Champion.findOne({ nombre: datos.nombre });
    if (yaExiste) {
      salteados++;
      continue;
    }

    await Champion.create({ ...datos, creadoPor: autor._id });
    creados++;
    console.log(`✅ Creado: ${datos.nombre}`);
  }

  console.log(`\nListo. ${creados} campeones nuevos, ${salteados} ya existían y se saltearon.`);
  await mongoose.connection.close();
};

run();
