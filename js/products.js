/*
  Para agregar un producto: copia un objeto del array y cambia los valores.
  Para marcarlo como vendido: agrega "vendido: true" a su objeto. Se muestra en gris, al final y sin botón de compra.
  Para quitarlo por completo: borra su objeto del array.
  "images" acepta uno o varios archivos dentro de img/products/.
  "estado" solo puede ser: "Nuevo", "Muy buen estado", "Buen estado", "Uso normal".
*/

const PRODUCTS = [
  {
    id: "funda-redmi-4-watch",
    nombre: "Funda protectora y correa para Redmi Watch 4",
    precioQ: 100,
    estado: "Buen estado",
    descripcionCorta: "Funda y correa para tu Redmi Watch 4, listas para usarse.",
    descripcionCompleta:
      "Funda protectora y correa para Redmi Watch 4, ambas en buen estado y listas para usarse.",
    especificaciones: ["Material de alta calidad", "Diseño ajustable", "Fácil instalación"],
    accesorios: ["1 funda protectora", "1 correa"],
    observaciones: "Escríbeme si quieres más fotos o detalles.",
    images: ["img/products/funda-redmi-4-watch-1.jpg", "img/products/funda-redmi-4-watch-2.jpg"],
  },
  {
    id: "ps4",
    nombre: "PlayStation 4 Slim",
    precioQ: 1500,
    estado: "Muy buen estado",
    descripcionCorta: "Consola de 500 GB con dos controles, lista para jugar.",
    descripcionCompleta:
      "PlayStation 4 en excelente funcionamiento, sin golpes ni fallas técnicas. Uso moderado, siempre en interiores y sobre superficie ventilada. Formateada y lista para configurarse desde cero.",
    especificaciones: [
      "Almacenamiento: 500 GB",
      "Incluye 2 controles inalámbricos",
      "Cable HDMI y cable de corriente originales",
    ],
    accesorios: ["2 controles DualShock 4", "Cable HDMI", "Cable de poder"],
    observaciones: "No incluye juegos físicos (se venden por separado).",
    images: ["img/products/ps4-1.jpg"],
  },
  {
    id: "hub-usb",
    nombre: "Hub USB 7 puertos",
    precioQ: 50,
    estado: "Buen estado",
    descripcionCorta: "Expansor USB 3.0 de 7 puertos, ideal para laptop.",
    descripcionCompleta:
      "Hub USB 3.0 de alta velocidad, 7 en 1, con conectores USB-C y USB-A. Es compatible con tabletas y se alimenta por USB (5 V).",
    especificaciones: [
      "7 puertos: conecta a la vez teclados, ratones, discos duros e impresoras",
      "Conectores USB-C y USB-A: sirve para laptops, tabletas, computadoras de escritorio y consolas",
      "USB 3.0: transferencia rápida de archivos y datos",
      "Alimentación por USB (5 V) y acabado metálico",
    ],
    accesorios: ["Cable integrado con conectores USB-A y USB-C"],
    observaciones: "Uso ligero, funciona sin problema.",
    images: ["img/products/hub-usb-1.jpg"],
  },
  {
    id: "camara-web",
    nombre: "Webcam Argom ARG-WC-9145BK",
    precioQ: 150,
    estado: "Muy buen estado",
    descripcionCorta: "Cámara web 1080p con micrófono integrado.",
    descripcionCompleta:
      "Cámara web usada solo para videollamadas de trabajo. Imagen nítida, buen desempeño con poca luz y micrófono integrado con buena captación.",
    especificaciones: [
      "Resolución de hasta 1080p con compensación automática de exposición",
      "Video a 30 fps",
      "Micrófono dual incorporado con aislamiento de ruido",
      "Luz LED con 3 modos de color y botón táctil",
      "Cubierta de privacidad incorporada",
    ],
    accesorios: ["Clip ajustable para monitor"],
    observaciones: "Con la caja original y en excelente estado funcional.",
    images: ["img/products/camara-web-1.jpg"],
  },
  {
    id: "God-of-War",
    nombre: "God of War para PlayStation 4",
    precioQ: 200,
    estado: "Buen estado",
    descripcionCorta: "Juego en disco, con su caja original.",
    descripcionCompleta:
      "El juego God of War en formato físico, en su caja original.",
    especificaciones: ["Formato físico (disco)", "Compatible con PS4 y PS4 Pro"],
    accesorios: ["Caja original del juego"],
    observaciones: "Escríbeme para conocer el estado exacto del disco y la caja.",
    images: ["img/products/god-of-war-1.jpg"],
  },
  {
    id: "God-of-War-Ragnarok",
    nombre: "God of War: Ragnarök para PlayStation 4",
    precioQ: 400,
    estado: "Buen estado",
    descripcionCorta: "Juego en disco, con su caja original.",
    descripcionCompleta:
      "El juego God of War: Ragnarök en formato físico, en su caja original.",
    especificaciones: ["Formato físico (disco)", "Compatible con PS4 y PS4 Pro"],
    accesorios: ["Caja original del juego"],
    observaciones: "Escríbeme para conocer el estado exacto del disco y la caja.",
    images: ["img/products/god-of-war-ragnarok-1.jpg"],
  },
  {
    id: "uncharted4",
    nombre: "Uncharted 4 para PlayStation 4",
    precioQ: 150,
    estado: "Buen estado",
    descripcionCorta: "Juego en disco, con su caja original.",
    descripcionCompleta:
      "El juego Uncharted 4 en formato físico, en su caja original.",
    especificaciones: ["Formato físico (disco)", "Compatible con PS4 y PS4 Pro"],
    accesorios: ["Caja original del juego"],
    observaciones: "Escríbeme para conocer el estado exacto del disco y la caja.",
    images: ["img/products/uncharted4-1.jpg"],
  },
  {
    id: "spiderman",
    nombre: "Spider-Man para PlayStation 4",
    precioQ: 200,
    estado: "Buen estado",
    descripcionCorta: "Juego en disco, con su caja original.",
    descripcionCompleta:
      "El juego Spider-Man en formato físico, en su caja original.",
    especificaciones: ["Formato físico (disco)", "Compatible con PS4 y PS4 Pro"],
    accesorios: ["Caja original del juego"],
    observaciones: "Escríbeme para conocer el estado exacto del disco y la caja.",
    images: ["img/products/spiderman-1.jpg"],
  },
];
