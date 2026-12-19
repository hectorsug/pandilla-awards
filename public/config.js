/* =========================================================================
   PANDILLA UNWRAPPED 2026 — CONFIGURACIÓN DE LA GALA
   type: "guess" → se adivina el ganador (10 pts + bonus 3/2/1 a los más rápidos)
   type: "vote"  → votación libre (no suma puntos)
   stat: true    → el reveal muestra barras con números, una por una
   mode          → cómo se vota en el celular: "botones" | "sobres" | "mantener" | "swipe" | "stickers"
   p             → id de la persona (para mostrar su cara). Ver "people" al final.
   media         → { type: "video" | "audio" | "image", src: "media/archivo" } (carpeta public/media/)
   showcase: true → antes de votar, cada clic muestra en grande el video/foto de un nominado
   ========================================================================= */
window.PANDILLA = {
  title: "Pandilla Unwrapped 2026",
  date: "Viernes 18/12 · 7:30 PM",
  defaultSeconds: 20,
  voteSeconds: 30,
  music: "media/sonidito.mp3",
  boardMusic: "media/tabla.mp3", // suena en cada tabla de posiciones (primeros 40 s)

  houseRules: [
    { t: "No vale entrar al grupo ni buscar dentro de él.", d: "Te pillamos: descalificado." },
    { t: "Prohibido grabar el material comprometedor de la Pandilla.", d: "Si cuelgas story: multa de 1 botella." },
    { t: "El que no se ríe, se nos va.", d: "" },
  ],

  guests: {
    title: "Bienvenidos, Giulio & Andrea",
    text: "Hoy son nuestros invitados: pueden reírse y jugar con todos. Tranquilos, no hay contenido de ustedes.",
    people: ["giulio", "andrea"],
  },

  categories: [
    {
      id: "prensa", type: "guess", stat: true, mode: "botones",
      title: "Prensa Pandilla",
      tagline: "¿Quién mandó más mensajes al grupo este año?",
      unit: "mensajes",
      options: [
        { id: "yassim", label: "Yassim", p: "yassim", value: 3201 },
        { id: "romi", label: "Romi", p: "romi", value: 3555 },
        { id: "sergio", label: "Sergio", p: "sergio", value: 1789 },
      ],
      winner: "romi",
      fact: "Desde julio. El chat es básicamente su podcast.",
    },
    {
      id: "nocturno", type: "vote", mode: "mantener", showcase: true,
      title: "Mejor Performance Nocturno",
      tagline: "La noche tiene memoria. Voten la mejor actuación del año.",
      options: [
        { id: "romina", label: "Romina", p: "romi", sub: "Tirada fuera de la casa de Dani", media: { type: "video", src: "media/nocturno-romina.mp4" } },
        { id: "primo", label: "Primo", p: "sergio", sub: "Y sus varias novias y presas", media: { type: "image", src: "media/nocturno-primo.jpg" } },
        { id: "dani", label: "Dani", p: "daniela", sub: "En el after, más de una vez este año…", media: { type: "video", src: "media/nocturno-dani.mp4" } },
        { id: "yassim", label: "Yassim", p: "yassim", sub: "Post ruptura con el fantasma", media: { type: "video", src: "media/nocturno-yassim.mp4" } },
        { id: "charlie", label: "Charlie", p: "carlos", sub: "Charlie del verano", media: { type: "video", src: "media/nocturno-charlie.mp4" } },
      ],
    },
    {
      id: "madrugada", type: "guess", stat: true, mode: "sobres",
      title: "Jodid@ de Madrugada",
      tagline: "¿Quién es el que más mete dengue para salir en la noche cuando estamos \"tranquilos\"?",
      unit: "mensajes de madrugada",
      options: [
        { id: "romi", label: "Romi", p: "romi", value: 98 },
        { id: "anac", label: "Ana C", p: "anac", value: 31 },
        { id: "yassim", label: "Yassim", p: "yassim", value: 105 },
      ],
      winner: "yassim",
      fact: "Romi abre la madrugada, Yassim la cierra.",
    },
    {
      id: "camionero", type: "guess", stat: true, mode: "mantener",
      title: "Boca de Camioner@",
      tagline: "¿Quién soltó más groserías en el chat? (csm, ptm y familia)",
      unit: "groserías",
      options: [
        { id: "anac", label: "Ana C", p: "anac", value: 44 },
        { id: "romi", label: "Romi", p: "romi", value: 85 },
        { id: "yassim", label: "Yassim", p: "yassim", value: 52 },
      ],
      winner: "romi",
      fact: "Casi el doble que el segundo lugar.",
    },
    {
      id: "audio", type: "vote", mode: "botones", showcase: true,
      title: "Mejor Audio 2026",
      tagline: "Escuchen con atención. Voten el audio del año.",
      options: [
        { id: "yassim", label: "Yassim", p: "yassim", sub: "Defendiendo el título de \"Me encanta estar borracha\"", media: { type: "audio", src: "media/audio-yassim.mp3" } },
        { id: "charlie", label: "Charlie", p: "carlos", sub: "\"Que alguien llame a alguien\"", media: { type: "video", src: "media/audio-charlie.mp4" } },
      ],
    },
    {
      id: "frase", type: "vote", mode: "swipe",
      title: "Mejor Frase 2026",
      tagline: "Palabras que quedaron para la historia del grupo.",
      options: [
        { id: "f1", label: "\"¿Quieren ver el souvenir que me dejó Ariana en el cel?\"", p: "juanse", sub: "Juanse · 2/8" },
        { id: "f2", label: "\"Dicen que el alcohol desinfecta, que me desinfecte\"", p: "tabatha", sub: "Tabatha · 16/8" },
        { id: "f3", label: "\"Lo único que casamos son borracheras, aclaro\"", p: "anac", sub: "Ana C · 13/10" },
        { id: "f4", label: "\"Hola, no llegué a Reniec\"", p: "anac", sub: "Ana C · 16/10" },
        { id: "f5", label: "\"Tabatha, este grupo va a una discoteca que se llama DAMIÁN\"", p: "hector", sub: "Hector · 5/11 · cuando hablábamos del papa" },
        { id: "f6", label: "\"Hoy me chaparía hasta un feo\"", p: "yassim", sub: "Yassim · 18/9" },
      ],
    },
    {
      id: "risitas", type: "guess", stat: true, mode: "sobres",
      title: "Premio Risitas",
      tagline: "¿Qué mensajes desataron más ataques de JAJAJA en el grupo?",
      unit: "mensajes que hicieron reír a 3+",
      options: [
        { id: "yassim", label: "Yassim", p: "yassim", value: 50 },
        { id: "anac", label: "Ana C", p: "anac", value: 55 },
        { id: "romi", label: "Romi", p: "romi", value: 44 },
      ],
      winner: "anac",
      fact: "Mensajes que hicieron reír a 3 o más personas.",
    },
    {
      id: "video", type: "vote", mode: "stickers", showcase: true,
      title: "Mejor Video 2026",
      tagline: "Las pruebas en movimiento. Voten el video del año.",
      options: [
        { id: "ap-iphone", label: "\"Chévere, que tu iPhone se fue\"", p: "anapau", sub: "AP", media: { type: "video", src: "media/video-ap-iphone.mp4" } },
        { id: "hector", label: "Derrotado por la vida", p: "hector", sub: "Hector", media: { type: "video", src: "media/video-hector.mp4" } },
        { id: "ap-suenos", label: "Guardiana de los sueños", p: "anapau", sub: "AP", media: { type: "video", src: "media/video-ap-durmiendo.mp4" } },
        { id: "anamaria", label: "Anne Mary takes Amador", sub: "Ana María", media: { type: "video", src: "media/video-anamaria.mp4" } },
        { id: "yassim", label: "Box humano Bad Bunny", p: "yassim", sub: "Yassim", media: { type: "video", src: "media/video-yassim.mp4" } },
      ],
    },
    {
      id: "alexa", type: "guess", stat: false, mode: "mantener",
      title: "Alexa Humana",
      tagline: "¿Quién pregunta las cosas más random de la vida en el grupo?",
      options: [
        { id: "carlos", label: "Carlos", p: "carlos", sub: "El que más pregunta en %" },
        { id: "katherine", label: "Katherine", p: "katherine", sub: "Siempre tiene una duda" },
        { id: "anac", label: "Ana C", p: "anac", sub: "La de las preguntas de la nada" },
      ],
      winner: "katherine",
      fact: "Best tartare, cancha de pádel, Raid que se enchufa, Jockey Outlet. Alexa, ¿dónde están?",
    },
    {
      id: "corresponsal", type: "guess", stat: false, mode: "swipe",
      title: "Corresponsal México",
      tagline: "¿Quién crees que nos reporta más desde México en el grupo?",
      options: [
        { id: "anapau", label: "Anapau", p: "anapau", sub: "Vive allá, wey" },
        { id: "camila", label: "Camila", p: "camila", sub: "Siempre de viaje" },
      ],
      winner: "camila",
      fact: "\"Lo que más extraño de Perú es el pollo a la brasa.\" Reportando desde CDMX.",
    },
    {
      id: "fomo", type: "guess", stat: true, mode: "stickers",
      title: "FOMO Internacional",
      tagline: "¿Quién escribió \"FOMO\" más veces en el grupo?",
      unit: "veces \"FOMO\"",
      options: [
        { id: "juanse", label: "Juanse", p: "juanse", value: 0 },
        { id: "camila", label: "Camila", p: "camila", value: 3 },
        { id: "anapau", label: "Anapau", p: "anapau", value: 6 },
      ],
      winner: "anapau",
      fact: "Y el 18% de sus mensajes son JAJAJA desde CDMX.",
    },
    {
      id: "foto", type: "vote", mode: "sobres", showcase: true,
      title: "Mejor Foto 2026",
      tagline: "Una imagen vale más que mil audios.",
      options: [
        { id: "charlie", label: "Pan con queso", p: "carlos", sub: "Charlie", media: { type: "image", src: "media/foto-charlie.jpg" } },
        { id: "ebriox", label: "E-BRIOX", p: "hector", p2: "yassim", p3: "carlos", sub: "Hector, Yassim & Charlie", media: { type: "image", src: "media/foto-ebriox.jpg" } },
        { id: "kick", label: "Kick the rules", p: "tabatha", p2: "yassim", sub: "Tabatha & Yassim", media: { type: "image", src: "media/foto-tabatha-yassim.jpg" } },
      ],
    },
    {
      id: "migajero", type: "guess", stat: false, mode: "botones",
      title: "El Migajero",
      tagline: "Se conforma con poquito. ¿Quién es?",
      options: [
        { id: "sergio", label: "Sergio", p: "sergio", sub: "Sospechoso habitual" },
        { id: "carlos", label: "Carlos", p: "carlos", sub: "Cara de inocente" },
        { id: "juanse", label: "Juanse", p: "juanse", sub: "Siempre listo" },
      ],
      winner: "carlos",
      fact: "Pidió esta categoría en el chat. Respeto por la honestidad.",
    },
    {
      id: "caida", type: "vote", mode: "sobres", showcase: true,
      title: "Mejor Caída",
      tagline: "La gravedad ganó esta vez. Voten la mejor caída del año.",
      options: [
        { id: "dani", label: "Marinera turns bad", p: "daniela", sub: "Dani", media: { type: "video", src: "media/caida-dani.mp4" } },
        { id: "romi", label: "Mucho after, poco equilibrio", p: "romi", sub: "Romi", media: { type: "video", src: "media/caida-romi.mp4" } },
      ],
    },
    {
      id: "hibrido", type: "guess", stat: false, mode: "mantener",
      title: "El Híbrido",
      tagline: "Toma y hace deporte en la misma semana. ¿Quién es?",
      options: [
        { id: "carlos", label: "Carlos", p: "carlos", sub: "Corre a las 6am" },
        { id: "yassim", label: "Yassim", p: "yassim", sub: "21K y tequila" },
        { id: "hector", label: "Hector", p: "hector", sub: "Spinning y shots" },
      ],
      winner: "hector",
      fact: "\"Eso mis híbridossss\" (Romi, 2026).",
    },
    {
      id: "revelacion", type: "vote", mode: "botones",
      title: "Revelación del Año",
      tagline: "Para bien o para mal, nadie lo vio venir.",
      options: [
        { id: "charlie", label: "Charlie", p: "carlos", sub: "El deportista: de anfitrión de previos a correr a las 6am" },
        { id: "anapaulina", label: "Ana Paulina", p: "anapau", sub: "La enamorada" },
        { id: "romina", label: "Romina", p: "romi", sub: "Aguanta pareja de madrugada" },
      ],
    },
    {
      id: "chape", type: "vote", mode: "swipe", showcase: true,
      title: "Chape Caleta",
      tagline: "Pasó, pero nadie tenía que enterarse. Voten el chape más caleta.",
      options: [
        { id: "tabatha", label: "¿Bad Bunny o Kova?", p: "tabatha", sub: "Tabatha", media: { type: "image", src: "media/chape-tabatha.jpg" } },
        { id: "charlie", label: "Beso pasión", p: "carlos", sub: "Charlie", media: { type: "video", src: "media/chape-charlie.mp4" } },
        { id: "juanse", label: "¿De qué distrito es?", p: "juanse", sub: "Juanse", media: { type: "video", src: "media/chape-juanse.mp4" } },
      ],
    },
    {
      id: "houdini", type: "vote", mode: "stickers",
      title: "Houdini Sex",
      tagline: "Estos participantes tienen sus historias, pero solo uno se larga y recién responde tarde en el grupo.",
      options: [
        { id: "romi", label: "Romi", p: "romi", sub: "Siempre hasta el final… ¿o no?" },
        { id: "yassim", label: "Yassim", p: "yassim", sub: "Ahora la ves, ahora no" },
        { id: "juanse", label: "Juanse", p: "juanse", sub: "Señor de la noche" },
      ],
    },
  ],

  // BONUS FINAL: carrera de taps antes del podio
  bonus: {
    id: "bonus",
    title: "Bonus final: La Persecución",
    tagline: "¡El zorro quiere alcanzar a la exploradora! Toca el botón lo más rápido que puedas durante 10 segundos para que escape.",
    seconds: 10,
    points: [13, 12, 11], // 1er, 2do y 3er lugar (los que más taps hicieron)
    chaser: { name: "El Zorro", face: "people/bonus-zorro.webp" },
    runner: { name: "La Exploradora", face: "people/bonus-exploradora.webp" },
  },

  nextEvent: {
    title: "Paellada de Yassim",
    text: "Paellada Bailable · Tropical Disco Edition. Sábado 9 de enero, desde las 5:00 PM.",
    image: "media/paellada.jpg",
  },

  special: {
    title: "Nuevo Fichaje 2027",
    names: "Giulio & Andrea",
    text: "Mención especial: bienvenidos oficialmente a la Pandilla.",
    people: ["giulio", "andrea"],
  },

  // caras (public/people/). La clave es el "p" de cada opción.
  people: {
    romi: "people/romi.webp", yassim: "people/yassim.webp", anac: "people/anac.webp", sergio: "people/sergio.webp",
    tabatha: "people/tabatha.webp", hector: "people/hector.webp", katherine: "people/katherine.webp", anapau: "people/anapau.webp",
    carlos: "people/carlos.webp", juanse: "people/juanse.webp", camila: "people/camila.webp", daniela: "people/daniela.webp",
    giulio: "people/giulio.webp", andrea: "people/andrea.webp",
  },
};
