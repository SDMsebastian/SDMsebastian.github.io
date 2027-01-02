/* Sense Desire: todo lo que la tienda puede cambiar está en este archivo */
/* id, nombre, marca, para quien, tipo, momento (D dia, N noche), color de la caja de muestra, familia, año, salida, corazon, fondo, precio
   notas, familia, año, genero y momento: consultados en fragrantica.es el 2 de enero de 2027 */
const PR = [
  ['yara', 'Yara', 'Lattafa', 'Ella', 'Árabe', 'D', '#e6b3b8', 'Oriental vainilla', 2020, 'orquídea, heliotropo, mandarina', 'acorde goloso, frutas tropicales', 'vainilla, almizcle, sándalo', 2895],
  ['khamrah', 'Khamrah', 'Lattafa', 'Unisex', 'Árabe', 'N', '#7c4e2b', 'Oriental especiada', 2022, 'canela, nuez moscada, bergamota', 'dátiles, praliné, nardos', 'vainilla, haba tonka, mirra, benjuí'],
  ['cdn', 'Club de Nuit Intense Man', 'Armaf', 'Él', 'Árabe', 'DN', '#1d1d20', 'Amaderada especiada', 2015, 'limón, piña, bergamota, grosella negra, manzana', 'abedul, jazmín, rosa', 'almizcle, ámbar gris, pachulí, vainilla'],
  ['asad', 'Asad', 'Lattafa', 'Él', 'Árabe', 'N', '#191714', 'Oriental', 2021, 'pimienta negra, tabaco, piña', 'pachulí, café, iris', 'vainilla, ámbar, benjuí, ládano'],
  ['kayali', 'Eden Juicy Apple 01', 'Kayali', 'Unisex', 'Nicho', 'D', '#a80f1a', 'Floral frutal gourmand', 2021, 'manzana roja, lichi, grosella negra, toronja', 'bayas silvestres, jazmín, rosa', 'azúcar, almizcle, vainilla, ámbar'],
  ['delina', 'Delina', 'Parfums de Marly', 'Ella', 'Nicho', 'D', '#d68f8f', 'Floral', 2017, 'lichi, ruibarbo, bergamota, nuez moscada', 'rosa turca, peonía, almizcle, vainilla', 'cachemira, incienso, cedro, vetiver'],
  ['eros', 'Eros', 'Versace', 'Él', 'Diseñador', 'DN', '#1b757c', 'Oriental amaderada', 2020, 'menta, manzana acaramelada, limón, mandarina', 'ambroxan, geranio, salvia esclarea', 'vainilla, cedro, sándalo, pachulí, cuero'],
  ['jadore', "J'adore", 'Dior', 'Ella', 'Diseñador', 'D', '#e7d6b2', 'Floral frutal', 1999, 'pera, melón, magnolia, durazno, mandarina', 'jazmín, nardos, fresia, rosa, orquídea', 'almizcle, vainilla, cedro, zarzamora'],
  ['goodgirl', 'Good Girl Blush', 'Carolina Herrera', 'Ella', 'Diseñador', 'D', '#e3a0a2', 'Chipre floral', 2023, 'bergamota, almendra amarga', 'peonía, ylang-ylang', 'vainilla, cumarina'],
  ['missdior', 'Miss Dior Blooming Bouquet', 'Dior', 'Ella', 'Diseñador', 'D', '#ebb9bf', 'Floral', 2023, 'bergamota, guisante de olor', 'peonía, rosa de Damasco', 'almizcle blanco'],
  ['gucci', 'Gucci Flora', 'Gucci', 'Ella', 'Diseñador', 'D', '#d67f86', 'Floral', 2021, 'flor de peral, bayas rojas, mandarina', 'gardenia, jazmín, frangipani', 'azúcar moreno, pachulí'],
  ['glory', 'Oud for Glory', 'Lattafa', 'Unisex', 'Árabe', 'N', '#1f1b16', 'Oriental amaderada', 2020, 'azafrán, nuez moscada, lavanda', 'oud, pachulí', 'oud, pachulí, almizcle'],
  ['eclaire', 'Eclaire', 'Lattafa', 'Ella', 'Árabe', 'DN', '#c6a172', 'Floral frutal gourmand', 2024, 'caramelo, leche, azúcar', 'miel, flores blancas', 'vainilla, praliné, almizcle'],
  ['hawasice', 'Hawas Ice', 'Rasasi', 'Él', 'Árabe', 'D', '#76889a', 'Aromática', 2023, 'manzana, limón, bergamota, anís estrellado', 'ciruela, azahar, cardamomo', 'almizcle, ámbar, musgo'],
  ['lionheart', 'Lionheart Man', 'Armaf', 'Él', 'Árabe', 'N', '#242220', 'Oriental fougère', 2025, 'menta, lavanda', 'vainilla, benjuí', 'miel, haba tonka, tabaco'],
  ['nebras', 'Nebras', 'Lattafa', 'Unisex', 'Árabe', 'DN', '#80582f', 'Oriental vainilla', 2022, 'bayas rojas, mandarina', 'vainilla, cacao, rosa', 'azúcar, haba tonka, almizcle, ámbar'],
  ['hawas', 'Hawas for Him', 'Rasasi', 'Él', 'Árabe', 'D', '#1b2c55', 'Aromática acuática', 2015, 'manzana, bergamota, limón, canela', 'notas acuosas, ciruela, azahar, cardamomo', 'ámbar gris, almizcle, pachulí'],
  ['9pm', '9PM Elixir', 'Afnan', 'Unisex', 'Árabe', 'N', '#672519', 'Oriental especiada', 2025, 'cardamomo, nuez moscada, elemí', 'pimienta de Jamaica, cuero, lavanda', 'vainilla, pachulí, ládano'],
  ['orientica', 'Oud Saffron', 'Orientica', 'Unisex', 'Árabe', 'N', '#471618', 'Amaderada especiada', 2021, 'notas orientales, vainilla', 'azafrán, pachulí', 'oud, almizcle, madera de gaiac'],
  ['hawastropical', 'Hawas Tropical', 'Rasasi', 'Él', 'Árabe', 'D', '#257a80', 'Aromática verde', 2025, 'agua de coco, hojas de higuera, jengibre', 'coco, higo, menta', 'sándalo, haba tonka, almizcle'],
  ['sillage', 'Club de Nuit Sillage', 'Armaf', 'Unisex', 'Árabe', 'D', '#d9d9d9', 'Almizcle floral amaderado', 2020, 'bergamota, limón, grosella negra, jengibre', 'rosa, iris, jazmín', 'ambroxan, almizcle, sándalo, cedro'],
  ['ameer', 'Ameer Al Oudh', 'Lattafa', 'Unisex', 'Árabe', 'N', '#ac5a17', 'Oriental', 2021, 'notas amaderadas, oud', 'azúcar, vainilla', 'oud, sándalo, notas herbales'],
  ['bharara', 'Bharara Bleu', 'Bharara', 'Él', 'Árabe', 'DN', '#142350', 'Aromática especiada', 2021, 'naranja, bergamota, limón', 'bayas silvestres', 'vainilla, ámbar, almizcle blanco']
].map(p => ({ id: p[0], n: p[1], m: p[2], q: p[3], t: p[4], d: p[5], k: p[6], f: p[7], a: p[8], sa: p[9], co: p[10], fo: p[11], r: p[12] || 0, no: [...new Set([p[9], p[10], p[11]].join(', ').split(', '))] }));
const CATEGORIAS = [['Árabe', 'Árabes', 'khamrah'], ['Nicho', 'Nicho', 'delina'], ['Diseñador', 'Diseñador', 'jadore']];
/* cuando llegue la foto real de una caja: se guarda como img/caja-ID.webp y se agrega el ID aqui */
const CAJAS = [];

const PORTADA = ['kayali', 'khamrah', 'yara', 'lionheart', 'delina'];
const OFERTAS = ['goodgirl', 'yara', 'lionheart'];
const VENDIDOS = ['yara', 'khamrah', 'cdn', 'asad'];

/* joyeria: cada pieza nueva es una linea. c: categoria, q: para quien, mt: material */
const JOYAS = [
  { id: 'collar', n: 'Collar de eslabón', c: 'Collares', q: 'Ella', r: 0 },
  { id: 'aretes', n: 'Aretes de eslabón', c: 'Aretes', q: 'Ella', r: 0 }
];
const JCAT = { Ella: ['Relojes', 'Aretes', 'Cadenas', 'Collares', 'Pulseras', 'Anillos', 'Estilo trébol'], 'Él': ['Relojes', 'Pulseras'] };
const MATERIAL = ['Baño de oro', 'Acero níquel'];

/* envio y empaque, en RD$ */
const ENVIO = [250, 400, 0], GRATIS = 10000, REGALO = 300;

const SLOGAN = 'Donde el aroma se convierte en joya'; /* fijo: no cambia con la temporada */

/* para encender las temporadas: true */
const TEMPORADA_ACTIVA = false;

/* temporadas: la pagina elige sola segun la fecha (mes-dia) */
const TEMPORADAS = {
  anio: { n: 'Año Nuevo', de: '12-26', a: '01-12', g: f => f.getFullYear() + (f.getMonth() > 5 ? 1 : 0), h: 'Año nuevo, aroma nuevo', p: 'Perfumes árabes, de nicho y de diseñador, y joyería para empezar el año con algo que se note.', o: 'Ofertas de Año Nuevo', c: '#F3EBDD', fx: 'chispa' },
  amor: { n: 'San Valentín', de: '01-20', a: '02-14', g: () => '14', h: 'Un aroma dice te quiero', p: 'Perfumes y joyería para regalar este 14 de febrero, con empaque de regalo.', o: 'Ofertas de San Valentín', c: '#F6E3DF', fx: 'petalo' },
  madres: { n: 'Día de las Madres', de: '05-05', a: '05-31', g: () => 'Mamá', h: 'Para quien huele a casa', p: 'Perfumes y joyería para mamá, con empaque de regalo y entrega donde ella esté.', o: 'Ofertas para mamá', c: '#F5E6E0', fx: 'petalo' },
  padres: { n: 'Día de los Padres', de: '07-05', a: '07-31', g: () => 'Papá', h: 'El perfume que él no se compra', p: 'Perfumes, relojes y pulseras para papá, con empaque de regalo.', o: 'Ofertas para papá', c: '#E9E4D8', fx: 'chispa' },
  navidad: { n: 'Navidad', de: '11-20', a: '12-25', g: () => '25', h: 'El regalo que se recuerda', p: 'Perfumes y joyería con empaque de regalo, listos para el 24.', o: 'Ofertas de Navidad', c: '#EFE9DC', fx: 'nieve' },
  base: { n: 'Todo el año', g: () => '', h: '', p: 'Perfumes 100 % originales, árabes, de nicho y de diseñador. Y joyería para completar el regalo.', o: 'Ofertas', c: '#F3EBDD', fx: '' }
};

/* mensajes del WhatsApp flotante segun la parte de la pagina */
const MENSAJES = {
  top: ['¡Hola! ¿Buscas un perfume? Escríbeme por aquí.', 'Puedes pulsar aquí para asesorarte.'],
  ofertas: ['¿Quieres saber qué hay en oferta hoy? Pregúntame.'], vendidos: ['¿No sabes cuál elegir? Te ayudo.'],
  perfumes: ['Dime qué aromas te gustan y te recomiendo uno.', '¿De día o de noche? Te asesoro aquí.'],
  comparar: ['¿Dudas entre dos? Escríbeme y lo vemos.'], joyeria: ['¿Buscas una pieza en especial? Pídemela por aquí.'],
  kits: ['Te ayudo a armar el regalo.'], opiniones: ['¿Ya compraste? Cuéntame cómo te fue.'],
  mayor: ['¿Quieres vender nuestros productos? Hablemos.'], tienda: ['¿Vienes a la tienda? Te digo cómo llegar.']
};
