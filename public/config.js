/* =========================================================================
   PANDILLA UNWRAPPED 2026 — CONFIGURACIÓN DE LA GALA
   Aquí se editan categorías, opciones, ganadores, premios y archivos.

   type: "guess"  → se adivina el ganador (suma puntos: 10 por acertar,
                    +3 / +2 / +1 a los 3 más rápidos que aciertan)
   type: "vote"   → votación libre (no suma puntos, gana el más votado)
   stat: true     → el reveal muestra barras con números, una por una
   mode           → cómo se vota en el celular:
                    "botones" | "sobres" | "mantener" | "swipe" | "stickers"
   seconds        → tiempo para responder
   media          → { type: "video" | "audio" | "image", src: "media/archivo.mp4" }
                    Sube los archivos a la carpeta public/media/
   ========================================================================= */
window.PANDILLA = {
  title: "Pandilla Unwrapped 2026",
  date: "Viernes 18/12 · 7:30 PM",
  defaultSeconds: 20,
  voteSeconds: 30,

  categories: [
    {
      id: "prensa", type: "guess", stat: true, mode: "botones",
      title: "Prensa Pandilla",
      tagline: "¿Quién mandó más mensajes al grupo este año?",
      unit: "mensajes",
      options: [
        { id: "yassim", label: "Yassim", value: 3201 },
        { id: "romi", label: "Romi", value: 3555 },
        { id: "sergio", label: "Sergio", value: 1789 },
      ],
      winner: "romi",
      prize: "Micrófono de juguete",
      fact: "3.555 mensajes desde julio. El chat es básicamente su podcast.",
    },
    {
      id: "nocturno", type: "vote", mode: "mantener",
      title: "Mejor Performance Nocturno",
      tagline: "La noche tiene memoria. Voten la mejor actuación del año.",
      options: [
        { id: "hector", label: "Hector", sub: "Trepado en el escenario del tardeo (22/11)" },
        { id: "yassim", label: "Yassim", sub: "\"¿Qué tan grave me caí?\" (15/10)" },
        { id: "daniela", label: "Daniela", sub: "Le jileó al DJ hasta que puso la latinada (5/9)" },
        { id: "anamaria", label: "Ana María", sub: "Invitada especial: hasta que prendieron las luces de Damian" },
      ],
      prize: "Medalla dorada",
    },
    {
      id: "madrugada", type: "guess", stat: true, mode: "sobres",
      title: "Jodid@ de Madrugada",
      tagline: "¿Quién mandó más mensajes entre las 2 y las 6 a.m.?",
      unit: "mensajes de madrugada",
      options: [
        { id: "romi", label: "Romi", value: 98 },
        { id: "anac", label: "Ana C", value: 31 },
        { id: "yassim", label: "Yassim", value: 105 },
      ],
      winner: "yassim",
      prize: "Antifaz para dormir",
      fact: "105 mensajes entre las 2 y las 6 a.m. Romi abre la madrugada, Yassim la cierra.",
    },
    {
      id: "camionero", type: "guess", stat: true, mode: "mantener",
      title: "Boca de Camioner@",
      tagline: "¿Quién soltó más groserías en el chat? (csm, ptm y familia)",
      unit: "groserías",
      options: [
        { id: "anac", label: "Ana C", value: 44 },
        { id: "romi", label: "Romi", value: 85 },
        { id: "yassim", label: "Yassim", value: 52 },
      ],
      winner: "romi",
      prize: "Camioncito de juguete + jabón",
      fact: "85 groserías. Casi el doble que el segundo lugar.",
    },
    {
      id: "audio", type: "vote", mode: "botones",
      title: "Mejor Audio 2026",
      tagline: "Escuchen con atención. Voten el audio del año.",
      options: [
        { id: "a1", label: "Audio de Romi", sub: "19/11", media: { type: "audio", src: "media/audio-1.mp3" } },
        { id: "a2", label: "Audio de Yassim", sub: "7/11", media: { type: "audio", src: "media/audio-2.mp3" } },
        { id: "a3", label: "\"Farmacéutica recuerda\"", sub: "Ana C · 10/11", media: { type: "audio", src: "media/audio-3.mp3" } },
      ],
      prize: "Medalla dorada",
    },
    {
      id: "delete", type: "guess", stat: true, mode: "swipe",
      title: "Delete",
      tagline: "¿Quién borró más mensajes? ¿Qué estaría escondiendo?",
      unit: "mensajes borrados",
      options: [
        { id: "tabatha", label: "Tabatha", value: 4 },
        { id: "juanse", label: "Juanse", value: 5 },
        { id: "anac", label: "Ana C", value: 4 },
      ],
      winner: "juanse",
      prize: "Borrador gigante",
      fact: "5 mensajes borrados. Nunca sabremos qué decían.",
    },
    {
      id: "testamentos", type: "guess", stat: true, mode: "stickers",
      title: "El Testamentos",
      tagline: "¿Quién escribe los mensajes más largos del grupo?",
      unit: "mensajes de +150 caracteres",
      options: [
        { id: "sergio", label: "Sergio", value: 8 },
        { id: "juanse", label: "Juanse", value: 5 },
        { id: "tabatha", label: "Tabatha", value: 5 },
      ],
      winner: "sergio",
      prize: "Libreta gigante",
      fact: "Además tiene el récord: un mensaje de 694 caracteres.",
    },
    {
      id: "frase", type: "vote", mode: "swipe",
      title: "Mejor Frase 2026",
      tagline: "Palabras que quedaron para la historia del grupo.",
      options: [
        { id: "f1", label: "\"¿Quieren ver lo que me dejó de souvenir Ariana?\"", sub: "Juanse" },
        { id: "f2", label: "\"No hay bolso que lo haga dudar\"", sub: "Katherine" },
        { id: "f3", label: "\"Cancelaron mi reu, Dios me quiere\"", sub: "Yassim" },
        { id: "f4", label: "\"¿Hoy va a haber besos de tres?\"", sub: "Juanse" },
        { id: "f5", label: "\"Le quitamos mercado a JV\"", sub: "Yassim" },
      ],
      prize: "Medalla dorada",
    },
    {
      id: "jajajas", type: "guess", stat: true, mode: "botones",
      title: "Premio Jajaja's",
      tagline: "¿Quién tiene el mayor % de mensajes que son SOLO risa?",
      unit: "% de sus mensajes", percent: true,
      options: [
        { id: "carlos", label: "Carlos", value: 15 },
        { id: "anapau", label: "Anapau", value: 18 },
        { id: "hector", label: "Hector", value: 19 },
      ],
      winner: "hector",
      prize: "Cojín emoji de risa",
      fact: "1 de cada 5 mensajes suyos es puro JAJAJA.",
    },
    {
      id: "risitas", type: "guess", stat: true, mode: "sobres",
      title: "Premio Risitas",
      tagline: "¿Qué mensajes desataron más ataques de JAJAJA en el grupo?",
      unit: "mensajes que hicieron reír a 3+",
      options: [
        { id: "yassim", label: "Yassim", value: 50 },
        { id: "anac", label: "Ana C", value: 55 },
        { id: "romi", label: "Romi", value: 44 },
      ],
      winner: "anac",
      prize: "Nariz de payaso",
      fact: "55 mensajes que hicieron reír a 3 o más personas.",
    },
    {
      id: "video", type: "vote", mode: "stickers",
      title: "Mejor Video 2026",
      tagline: "Las pruebas en movimiento. Voten el video del año.",
      options: [
        { id: "v1", label: "\"Orgulloso de esta temática\"", sub: "Hector · 2/8", media: { type: "video", src: "media/video-1.mp4" } },
        { id: "v2", label: "Damian con Ana María", sub: "Romi · 19/9", media: { type: "video", src: "media/video-2.mp4" } },
        { id: "v3", label: "Lo del verano pasado", sub: "Romi · 1/10", media: { type: "video", src: "media/video-3.mp4" } },
      ],
      prize: "Medalla dorada",
    },
    {
      id: "alexa", type: "guess", stat: false, mode: "mantener",
      title: "Alexa Humana",
      tagline: "\"¿Best tartare?\" \"¿Raid que se enchufa?\" ¿Quién usa el grupo como buscador?",
      options: [
        { id: "carlos", label: "Carlos", sub: "El que más pregunta en %" },
        { id: "katherine", label: "Katherine", sub: "Siempre tiene una duda" },
        { id: "anac", label: "Ana C", sub: "La de las preguntas de la nada" },
      ],
      winner: "katherine",
      prize: "Parlante bluetooth mini",
      fact: "Best tartare, cancha de pádel, Raid que se enchufa, Jockey Outlet. Alexa, ¿dónde están?",
    },
    {
      id: "corresponsal", type: "guess", stat: false, mode: "swipe",
      title: "Corresponsal México",
      tagline: "¿Quién nos reporta desde México con foto y Salu2?",
      options: [
        { id: "anapau", label: "Anapau", sub: "Vive allá, wey" },
        { id: "juanse", label: "Juanse", sub: "Embajador internacional" },
        { id: "camila", label: "Camila", sub: "Siempre de viaje" },
      ],
      winner: "camila",
      prize: "Salsa Valentina",
      fact: "\"Lo que más extraño de Perú es el pollo a la brasa.\" Reportando desde CDMX.",
    },
    {
      id: "fomo", type: "guess", stat: true, mode: "stickers",
      title: "FOMO Internacional",
      tagline: "¿Quién escribió \"FOMO\" más veces en el grupo?",
      unit: "veces \"FOMO\"",
      options: [
        { id: "yassim", label: "Yassim", value: 4 },
        { id: "camila", label: "Camila", value: 3 },
        { id: "anapau", label: "Anapau", value: 6 },
      ],
      winner: "anapau",
      prize: "Binoculares de juguete",
      fact: "6 veces FOMO y 18% de sus mensajes son JAJAJA desde CDMX.",
    },
    {
      id: "foto", type: "vote", mode: "sobres",
      title: "Mejor Foto 2026",
      tagline: "Una imagen vale más que mil audios.",
      options: [
        { id: "p1", label: "El souvenir", sub: "Juanse · 2/8", media: { type: "image", src: "media/foto-1.jpg" } },
        { id: "p2", label: "\"Tomaré silenciosamente\"", sub: "Carlos · 5/9", media: { type: "image", src: "media/foto-2.jpg" } },
        { id: "p3", label: "VAPE versión RAID", sub: "Romi · 7/12", media: { type: "image", src: "media/foto-3.jpg" } },
      ],
      prize: "Medalla dorada",
    },
    {
      id: "migajero", type: "guess", stat: false, mode: "botones",
      title: "El Migajero",
      tagline: "Se conforma con poquito. ¿Quién es?",
      options: [
        { id: "sergio", label: "Sergio", sub: "Sospechoso habitual" },
        { id: "carlos", label: "Carlos", sub: "Cara de inocente" },
        { id: "juanse", label: "Juanse", sub: "Siempre listo" },
      ],
      winner: "carlos",
      prize: "Pan molido",
      fact: "Pidió esta categoría en el chat. Respeto por la honestidad.",
    },
    {
      id: "caida", type: "guess", stat: false, mode: "sobres",
      title: "Mejor Caída",
      tagline: "La gravedad ganó esta vez. ¿Quién se llevó la mejor caída?",
      options: [
        { id: "yassim", label: "Yassim", sub: "\"¿Qué tan grave me caí?\"" },
        { id: "hector", label: "Hector", sub: "Bajando del escenario" },
        { id: "daniela", label: "Daniela", sub: "Nadie lo vio venir" },
      ],
      winner: "daniela",
      prize: "Rodilleras",
      fact: "Elegancia hasta en el suelo.",
    },
    {
      id: "hibrido", type: "guess", stat: false, mode: "mantener",
      title: "El Híbrido",
      tagline: "Toma y hace deporte en la misma semana. ¿Quién es?",
      options: [
        { id: "carlos", label: "Carlos", sub: "Corre a las 6am" },
        { id: "yassim", label: "Yassim", sub: "21K y tequila" },
        { id: "hector", label: "Hector", sub: "Spinning y shots" },
      ],
      winner: "hector",
      prize: "Tomatodo + vasito de shot",
      fact: "\"Eso mis híbridossss\" (Romi, 2026).",
    },
    {
      id: "revelacion", type: "vote", mode: "botones",
      title: "Revelación del Año",
      tagline: "Para bien o para mal, nadie lo vio venir.",
      options: [
        { id: "charlie", label: "Charlie", sub: "El deportista: de anfitrión de previos a correr a las 6am" },
        { id: "anapaulina", label: "Ana Paulina", sub: "La enamorada" },
        { id: "romina", label: "Romina", sub: "Aguanta pareja de madrugada: 157 mensajes entre la 1 y las 6 a.m." },
      ],
      prize: "Trofeo dorado",
    },
    {
      id: "chape", type: "guess", stat: false, mode: "swipe",
      title: "Chape Caleta",
      tagline: "Pasó, pero nadie tenía que enterarse. ¿Quién?",
      options: [
        { id: "juanse", label: "Juanse", sub: "Pidió besos de tres" },
        { id: "tabatha", label: "Tabatha", sub: "Nadie sospecha de ella" },
        { id: "yassim", label: "Yassim", sub: "\"Hoy chapo\"" },
      ],
      winner: "tabatha",
      prize: "Lentes oscuros",
      fact: "Lo que pasa en el concierto de Benito… termina en el chat.",
    },
    {
      id: "polinizacion", type: "vote", mode: "stickers",
      title: "Premio Polinización",
      tagline: "De flor en flor. ¿Quién polinizó más este año?",
      options: [
        { id: "n1", label: "Nominado 1", sub: "Por definir" },
        { id: "n2", label: "Nominado 2", sub: "Por definir" },
        { id: "n3", label: "Nominado 3", sub: "Por definir" },
      ],
      prize: "Frasco de miel",
    },
    {
      id: "houdini", type: "guess", stat: false, mode: "stickers",
      title: "Houdini Sex",
      tagline: "Desaparece de la fiesta sin avisar y reaparece en otra cama. ¿Quién?",
      options: [
        { id: "romi", label: "Romi", sub: "Siempre hasta el final… ¿o no?" },
        { id: "yassim", label: "Yassim", sub: "Ahora la ves, ahora no" },
        { id: "juanse", label: "Juanse", sub: "Señor de la noche" },
      ],
      winner: "yassim",
      prize: "Varita mágica + condón con lazo",
      fact: "Abracadabra. Y desapareció.",
    },
  ],

  special: {
    title: "Nuevo Fichaje 2027",
    names: "Giulio & Andrea",
    text: "Mención especial: bienvenidos oficialmente a la Pandilla.",
  },

  // nombres para registrarse con un toque (también pueden escribir otro)
  roster: ["Romi", "Yassim", "Ana C", "Sergio", "Tabatha", "Hector", "Katherine", "Anapau", "Carlos", "Juanse", "Camila", "Daniela", "Giulio", "Andrea"],
};
