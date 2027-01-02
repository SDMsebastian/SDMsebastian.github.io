/* Sense Desire: todo lo que la tienda puede cambiar está en este archivo */
/* id, nombre, marca, para quien, tipo, momento (D dia, N noche), notas principales, precio */
const PR = [
  ['yara', 'Yara', 'Lattafa', 'Ella', 'Árabe', 'D', 'orquídea, heliotropo, mandarina, vainilla, sándalo', 2895],
  ['khamrah', 'Khamrah', 'Lattafa', 'Unisex', 'Árabe', 'N', 'canela, dátil, praliné, vainilla, haba tonka'],
  ['cdn', 'Club de Nuit Intense Man', 'Armaf', 'Él', 'Árabe', 'DN', 'limón, piña, grosella negra, abedul, almizcle'],
  ['asad', 'Asad', 'Lattafa', 'Él', 'Árabe', 'N', 'pimienta negra, tabaco, café, pachulí, vainilla'],
  ['kayali', 'Eden Juicy Apple 01', 'Kayali', 'Ella', 'Nicho', 'D', 'manzana roja, lichi, frutos rojos, jazmín, vainilla'],
  ['delina', 'Delina', 'Parfums de Marly', 'Ella', 'Nicho', 'D', 'lichi, ruibarbo, rosa, peonía, vainilla'],
  ['eros', 'Eros', 'Versace', 'Él', 'Diseñador', 'N', 'menta, manzana, limón, ambroxan, vainilla'],
  ['jadore', "J'adore", 'Dior', 'Ella', 'Diseñador', 'D', 'pera, magnolia, rosa, jazmín, almizcle'],
  ['goodgirl', 'Good Girl Blush', 'Carolina Herrera', 'Ella', 'Diseñador', 'DN', 'bergamota, peonía, ylang-ylang, vainilla, haba tonka'],
  ['missdior', 'Miss Dior Blooming Bouquet', 'Dior', 'Ella', 'Diseñador', 'D', 'mandarina, peonía, rosa, almizcle'],
  ['gucci', 'Gucci Flora', 'Gucci', 'Ella', 'Diseñador', 'D', 'frutos rojos, flor de pera, gardenia, jazmín, azúcar moreno'],
  ['glory', 'Oud for Glory', 'Lattafa', 'Unisex', 'Árabe', 'N', 'azafrán, nuez moscada, lavanda, oud, pachulí'],
  ['eclaire', 'Eclaire', 'Lattafa', 'Ella', 'Árabe', 'DN', 'caramelo, leche, miel, praliné, vainilla'],
  ['hawasice', 'Hawas Ice', 'Rasasi', 'Él', 'Árabe', 'D', 'manzana, limón, bergamota, ciruela, almizcle'],
  ['lionheart', 'Lionheart Man', 'Armaf', 'Él', 'Árabe', 'N', 'lavanda, menta, vainilla, miel, tabaco'],
  ['nebras', 'Nebras', 'Lattafa', 'Unisex', 'Árabe', 'N', 'frutos rojos, mandarina, cacao, vainilla, haba tonka'],
  ['hawas', 'Hawas for Him', 'Rasasi', 'Él', 'Árabe', 'D', 'manzana, canela, ciruela, cardamomo, almizcle'],
  ['9pm', '9PM Elixir', 'Afnan', 'Él', 'Árabe', 'N', 'cardamomo, nuez moscada, cuero, pachulí, vainilla'],
  ['orientica', 'Oud Saffron', 'Orientica', 'Unisex', 'Árabe', 'N', 'vainilla, azafrán, pachulí, oud, almizcle'],
  ['hawastropical', 'Hawas Tropical', 'Rasasi', 'Él', 'Árabe', 'D', 'agua de coco, higo, jengibre, menta, haba tonka'],
  ['sillage', 'Club de Nuit Sillage', 'Armaf', 'Unisex', 'Árabe', 'D', 'bergamota, limón, grosella negra, iris, almizcle'],
  ['ameer', 'Ameer Al Oudh', 'Lattafa', 'Unisex', 'Árabe', 'N', 'oud, madera, vainilla, azúcar, sándalo'],
  ['bharara', 'Bharara Bleu', 'Bharara', 'Él', 'Árabe', 'D', 'naranja, limón, bergamota, frutos rojos, vainilla']
].map(p => ({ id: p[0], n: p[1], m: p[2], q: p[3], t: p[4], d: p[5], no: p[6].split(', '), r: p[7] || 0 }));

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

/* temporadas: la pagina elige sola segun la fecha (mes-dia) */
const TEMPORADAS = {
  anio: { n: 'Año Nuevo', de: '12-26', a: '01-12', g: f => f.getFullYear() + (f.getMonth() > 5 ? 1 : 0), h: 'Año nuevo, aroma nuevo', p: 'Perfumes árabes, de nicho y de diseñador, y joyería para empezar el año con algo que se note.', o: 'Ofertas de Año Nuevo', c: '#F3EBDD', fx: 'chispa' },
  amor: { n: 'San Valentín', de: '01-20', a: '02-14', g: () => '14', h: 'Un aroma dice te quiero', p: 'Perfumes y joyería para regalar este 14 de febrero, con empaque de regalo.', o: 'Ofertas de San Valentín', c: '#F6E3DF', fx: 'petalo' },
  madres: { n: 'Día de las Madres', de: '05-05', a: '05-31', g: () => 'Mamá', h: 'Para quien huele a casa', p: 'Perfumes y joyería para mamá, con empaque de regalo y entrega donde ella esté.', o: 'Ofertas para mamá', c: '#F5E6E0', fx: 'petalo' },
  padres: { n: 'Día de los Padres', de: '07-05', a: '07-31', g: () => 'Papá', h: 'El perfume que él no se compra', p: 'Perfumes, relojes y pulseras para papá, con empaque de regalo.', o: 'Ofertas para papá', c: '#E9E4D8', fx: 'chispa' },
  navidad: { n: 'Navidad', de: '11-20', a: '12-25', g: () => '25', h: 'El regalo que se recuerda', p: 'Perfumes y joyería con empaque de regalo, listos para el 24.', o: 'Ofertas de Navidad', c: '#EFE9DC', fx: 'nieve' },
  base: { n: 'Todo el año', g: () => '', h: '', p: 'Perfumes 100 % originales, árabes, de nicho y de diseñador. Y joyería para completar el regalo.', o: 'Ofertas de temporada', c: '#F3EBDD', fx: 'chispa' }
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
