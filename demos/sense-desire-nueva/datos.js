/* Sense Desire: todo lo que la tienda puede cambiar está en este archivo */
/* id, nombre, marca, para quien, tipo, momento (D dia, N noche), color de la caja de muestra, familia, año, salida, corazon, fondo, precio
   notas, familia, año, genero y momento: consultados en fragrantica.es el 2 de enero de 2027 */
let PRIMEROS = 1;
const PR = [
  ['yara', 'Yara', 'Lattafa', 'Ella', 'Árabe', 'D', '#e6b3b8', 'Oriental vainilla', 2020, 'orquídea, heliotropo, mandarina', 'acorde goloso, frutas tropicales', 'vainilla, almizcle, sándalo', [[100, 3395]]],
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
  ['hawasice', 'Hawas Ice', 'Rasasi', 'Él', 'Árabe', 'D', '#76889a', 'Aromática', 2023, 'manzana, limón, bergamota, anís estrellado', 'ciruela, azahar, cardamomo', 'almizcle, ámbar, musgo', [[100, 4795]]],
  ['lionheart', 'Lionheart Man', 'Armaf', 'Él', 'Árabe', 'N', '#242220', 'Oriental fougère', 2025, 'menta, lavanda', 'vainilla, benjuí', 'miel, haba tonka, tabaco'],
  ['nebras', 'Nebras', 'Lattafa', 'Unisex', 'Árabe', 'DN', '#80582f', 'Oriental vainilla', 2022, 'bayas rojas, mandarina', 'vainilla, cacao, rosa', 'azúcar, haba tonka, almizcle, ámbar'],
  ['hawas', 'Hawas for Him', 'Rasasi', 'Él', 'Árabe', 'D', '#1b2c55', 'Aromática acuática', 2015, 'manzana, bergamota, limón, canela', 'notas acuosas, ciruela, azahar, cardamomo', 'ámbar gris, almizcle, pachulí', [[100, 0]]],
  ['9pm', '9PM Elixir', 'Afnan', 'Unisex', 'Árabe', 'N', '#672519', 'Oriental especiada', 2025, 'cardamomo, nuez moscada, elemí', 'pimienta de Jamaica, cuero, lavanda', 'vainilla, pachulí, ládano'],
  ['orientica', 'Oud Saffron', 'Orientica', 'Unisex', 'Árabe', 'N', '#471618', 'Amaderada especiada', 2021, 'notas orientales, vainilla', 'azafrán, pachulí', 'oud, almizcle, madera de gaiac'],
  ['hawastropical', 'Hawas Tropical', 'Rasasi', 'Él', 'Árabe', 'D', '#257a80', 'Aromática verde', 2025, 'agua de coco, hojas de higuera, jengibre', 'coco, higo, menta', 'sándalo, haba tonka, almizcle'],
  ['sillage', 'Club de Nuit Sillage', 'Armaf', 'Unisex', 'Árabe', 'D', '#d9d9d9', 'Almizcle floral amaderado', 2020, 'bergamota, limón, grosella negra, jengibre', 'rosa, iris, jazmín', 'ambroxan, almizcle, sándalo, cedro'],
  ['ameer', 'Ameer Al Oudh', 'Lattafa', 'Unisex', 'Árabe', 'N', '#ac5a17', 'Oriental', 2021, 'notas amaderadas, oud', 'azúcar, vainilla', 'oud, sándalo, notas herbales'],
  ['bharara', 'Bharara Bleu', 'Bharara', 'Él', 'Árabe', 'DN', '#142350', 'Aromática especiada', 2021, 'naranja, bergamota, limón', 'bayas silvestres', 'vainilla, ámbar, almizcle blanco'],
  ['jouri', 'Jouri', 'Lattafa', 'Ella', 'Árabe', 'DN', '#d98a9a', 'Floral frutal', 2026, 'pitahaya, cereza, naranja', 'peonía, frambuesa, frangipani, nenúfar', 'vainilla, pachulí, haba tonka', [[100, 4895]]],
  ['yaraelixir', 'Yara Elixir', 'Lattafa', 'Ella', 'Árabe', 'DN', '#c9566f', 'Oriental vainilla', 2025, 'fresa, grosella negra', 'jazmín, azahar', 'vainilla, caramelo, ámbar, almizcle', [[100, 0]]],
  ['yaratous', 'Yara Tous', 'Lattafa', 'Ella', 'Árabe', 'D', '#e8a33c', '', 2023, 'mango, coco, maracuyá', 'jazmín, azahar, heliotropo', 'vainilla, almizcle, cachemira', [[100, 3975]]],
  ['yaramoi', 'Yara Moi', 'Lattafa', 'Ella', 'Árabe', 'DN', '#ece6dc', '', 2022, 'jazmín, durazno', 'caramelo, ámbar', 'pachulí, sándalo', [[100, 3695]], 'solo'],
  ['yaracandy', 'Yara Candy', 'Lattafa', 'Ella', 'Árabe', 'D', '#c8283f', 'Floral frutal gourmand', 2024, 'grosella negra, mandarina verde', 'caramelo de fresa, gardenia', 'vainilla, almizcle, ámbar, sándalo', [[100, 3795]], 'solo'],
  ['mayar', 'Mayar Women', 'Lattafa', 'Ella', 'Árabe', 'D', '#b9506b', 'Floral frutal', 2022, 'lichi, frambuesa, hojas de violeta', 'rosa blanca, peonía, jazmín', 'almizcle, vainilla', [[100, 5395]]],
  ['victoria', 'Victoria', 'Lattafa', 'Unisex', 'Árabe', 'D', '#d9b36a', 'Floral frutal gourmand', 2025, 'tarta de limón, merengue', 'neroli', 'vainilla', [[100, 5795]]],
  ['nobleblush', 'Noble Blush', 'Lattafa', 'Ella', 'Árabe', 'D', '#e7a09f', 'Floral frutal gourmand', 2024, 'leche de rosas', 'merengue, almendra', 'vainilla, almizcle, sándalo', [[100, 5795]], 'par'],
  ['marwa', 'Marwa', 'Arabiyat Prestige', 'Él', 'Árabe', 'D', '#9aa0a6', 'Cítrica aromática', 2025, 'jengibre, bergamota, petit grain', 'té, incienso, geranio', 'ambroxan, madera de gaiac, almizcle', [[100, 5895]], 'solo', 'También en esencia de 60 y 100 ml'],
  ['kobra', 'Hawas Kobra', 'Rasasi', 'Él', 'Árabe', 'D', '#2f5d3a', 'Oriental amaderada', 2025, 'jengibre, bergamota, mandarina', 'té verde, neroli, canela', 'almizcle, notas amaderadas, ámbar', [[100, 4495]]],
  ['cdnoud', 'Club de Nuit Oud', 'Armaf', 'Unisex', 'Árabe', 'N', '#b88a52', '', 2023, 'durazno, maracuyá, pera, piña, ciruela', 'cachemira, jazmín, violeta, fresia', 'almizcle, oud, vainilla, ámbar', [[100, 3795]], 'par'],
  ['malibu', 'Hawas Malibu', 'Rasasi', 'Unisex', 'Árabe', 'DN', '#e08a5a', 'Aromática', 2025, 'piña, naranja, toronja', 'ámbar, raíz de lirio, lavanda', 'haba tonka, almizcle, pachulí', [[100, 4795]]],
  ['rayhaan', 'Rayhaan Elixir', 'Rayhaan', 'Unisex', 'Árabe', 'N', '#5a2230', 'Oriental amaderada', 2024, 'menta, bergamota', 'lavanda, benjuí', 'vainilla, haba tonka', [[100, 3895]]],
  ['imperiale', 'Club de Nuit Impériale', 'Armaf', 'Ella', 'Árabe', 'DN', '#e4ded2', '', 2022, 'lichi, bergamota, nuez moscada', 'rosa turca, vainilla, almizcle, peonía', 'vainilla, incienso, cachemira, cedro', [[105, 5396], [200, 4595]]],
  ['odysseyaoud', 'Odyssey Aoud Edition', 'Armaf', 'Él', 'Árabe', 'N', '#5b3a22', 'Amaderada especiada', 2023, 'azafrán, nuez moscada, lavanda', 'oud, notas amaderadas', 'almizcle, ambroxan, pachulí', [[100, 0]]],
  ['odysseyaqua', 'Odyssey Aqua', 'Armaf', 'Él', 'Árabe', 'D', '#3c86a8', 'Amaderada aromática', 2023, 'naranja, toronja, abrótano', 'menta, lavanda', 'ambroxan, ciprés, pachulí', [[100, 3895]]],
  ['musamam', 'Musamam', 'Lattafa', 'Unisex', 'Árabe', 'N', '#3a2a1e', 'Amaderada aromática', 2022, 'azafrán, mandarina, lavanda', 'maderas ambaradas, cedro, geranio', 'incienso, ládano', [[100, 0]]],
  ['hisconfession', 'His Confession', 'Lattafa', 'Él', 'Árabe', 'N', '#6d2a2c', 'Oriental amaderada', 2024, 'canela, lavanda, mandarina', 'iris, benjuí, ciprés', 'vainilla, haba tonka, ámbar, incienso', [[100, 4495]]],
  ['cdnice', 'Club de Nuit Ice', 'Armaf', 'Unisex', 'Árabe', '', '#9cc3d6', '', 0, '', '', '', [[105, 4795, 3849]]],
  ['asadbourbon', 'Asad Bourbon', 'Lattafa', 'Él', 'Árabe', 'N', '#6b3320', 'Oriental especiada', 2025, 'lavanda, ciruela, pimienta rosa', 'cacao, nuez moscada, davana', 'vainilla bourbon, ámbar, vetiver', [[100, 0]], 'par'],
  ['royale', 'Game of Spades Royale', 'Jo Milano Paris', 'Unisex', 'Árabe', 'N', '#ece7db', '', 0, 'cacao, avellana', 'jazmín sambac, cedro', 'caramelo, ambroxan, musgo', [[100, 5795, 4849]], 'par'],
  ['icefreeze', 'Hawas Ice Freeze', 'Rasasi', 'Él', 'Árabe', 'D', '#a9cfe0', 'Cítrica aromática', 2026, 'mandarina, naranja, bergamota', 'jengibre, menta, lirio de los valles', 'ámbar gris, almizcle, sándalo', [[100, 5795, 0, 5216]]],
  ['fakhar', 'Fakhar', 'Lattafa', 'Él', 'Árabe', 'D', '#232a3a', 'Oriental', 2022, 'manzana, bergamota, jengibre', 'lavanda, salvia, enebro, geranio', 'haba tonka, cedro, vetiver', [[100, 4595]]],
  ['dunescape', 'Dubai Dunescape', 'Armaf', 'Unisex', 'Árabe', 'D', '#c98d4e', 'Aromática fougère', 2025, 'naranja sanguina, bergamota, jengibre, enebro', 'manzana, geranio, cachemira, rosa', 'almizcle, ámbar, sándalo', [[100, 0]]],
  ['armafdubai', 'Armaf Dubai', 'Armaf', 'Él', 'Árabe', '', '#8a6a3c', '', 0, '', '', '', [[100, 0]]],
  ['9pmafnan', '9 PM', 'Afnan', 'Él', 'Árabe', 'N', '#1b1b1d', 'Oriental vainilla', 2020, 'manzana, canela, lavanda, bergamota', 'azahar, lirio de los valles', 'vainilla, haba tonka, ámbar, pachulí', [[100, 3795, 3249]], 'par'],
  ['vintage', 'Vintage Radio', 'Lattafa', 'Unisex', 'Árabe', 'DN', '#b9d2cb', 'Oriental amaderada', 2023, 'lavanda, salvia, bergamota', 'ciruela, palo santo, pimienta negra', 'sándalo, oud', [[100, 0]], 'solo'],
  ['royalbleu', 'Royal Bleu', 'Orientica', 'Unisex', 'Árabe', 'DN', '#1d2380', '', 2022, 'manzana verde, lavanda, pimienta, mandarina', 'cardamomo, geranio, violeta, jazmín', 'vainilla, sándalo, madera de gaiac, pachulí', [[100, 6395]], 'par'],
  ['bluesapphire', 'Game of Spades Blue Sapphire', 'Jo Milano Paris', 'Unisex', 'Árabe', 'DN', '#1f4fa3', 'Oriental floral', 2026, 'limón, manzanilla, salvia, azafrán', 'rosa, jazmín, magnolia', 'oud, pachulí, ámbar', [[100, 6795]]],
  ['artuniverse', 'Art of Universe', 'Lattafa', 'Unisex', 'Árabe', 'D', '#2b4f9a', 'Cítrica aromática', 2025, 'mandarina, jengibre, bergamota, menta', 'pera, azahar', 'almizcle, ámbar, cedro', [[100, 5595]], 'par'],
  ['teriaq', 'Teriaq Intense', 'Lattafa', 'Unisex', 'Árabe', 'N', '#7a3b1d', 'Oriental especiada', 2024, 'azafrán, bergamota', 'licor de ciruela, canela', 'ámbar, haba tonka, benjuí', [[100, 5395]]],
  ['untold', 'Club de Nuit Untold', 'Armaf', 'Unisex', 'Árabe', 'N', '#a3156b', '', 2022, 'azafrán, jazmín', 'maderas ambaradas, ámbar gris', 'resina de abeto, cedro', [[100, 4595]], 'par'],
  ['win', 'Game of Spades Win', 'Jo Milano Paris', 'Unisex', 'Árabe', 'DN', '#17967f', 'Floral frutal gourmand', 2025, 'lichi, mandarina, casis', 'nenúfar, peonía, jazmín', 'ambroxan, praliné, almizcle, vainilla', [[100, 5795]], 'solo'],
  ['thalassos', 'Game of Spades Thalassos', 'Jo Milano Paris', 'Unisex', 'Árabe', '', '#1f7f9a', '', 0, '', '', '', [[100, 0]]],
  ['paradise', 'Paradise by Stallion 53', 'Emper', 'Unisex', 'Árabe', '', '#b59a5c', '', 0, '', '', '', [[100, 5595]]],
  ['lafuria', 'La Furia by Stallion 53', 'Emper', 'Unisex', 'Árabe', '', '#9c2b2b', '', 0, '', '', '', [[100, 5595]], '', 'Incluye travel spray de 10 ml'],
  ['labomba', 'Rome La Bomba', 'Most Perfume', 'Unisex', 'Árabe', '', '#c2476d', '', 0, '', '', '', [[100, 4495]]],
  ['bhararaking', 'Bharara King', 'Bharara', 'Él', 'Árabe', 'N', '#3b332c', 'Aromática', 2021, 'naranja, bergamota, limón', 'notas afrutadas', 'vainilla, almizcle blanco, ámbar', [[100, 0]], 'solo'],
  ['eternal', 'Eternal Touch', 'Maison Alhambra', 'Unisex', 'Árabe', 'N', '#4a2115', 'Oriental', 2024, 'hojas de tabaco, notas especiadas', 'vainilla, haba tonka, cacao, flor de tabaco', 'frutas secas, notas amaderadas', [[100, 0]], 'par'],
  ['honorglory', 'Honor & Glory', 'Lattafa', 'Unisex', 'Árabe', 'DN', '#e9dfc8', '', 2023, 'piña, crème brûlée', 'canela, cúrcuma, pimienta negra, benjuí', 'vainilla, sándalo, cachemira, musgo', [[100, 5795]], 'solo'],
  ['supremacy', 'Supremacy Not Only Intense', 'Afnan', 'Él', 'Árabe', 'DN', '#25272b', 'Oriental especiada', 2021, 'grosella negra, bergamota, manzana', 'musgo de roble, pachulí, lavanda', 'ámbar gris, almizcle, azafrán', [[100, 0]]],
  ['nightout', '9 PM Night Out', 'Afnan', 'Unisex', 'Árabe', 'N', '#3b1f57', 'Oriental especiada', 2026, 'pitahaya, coñac, lavanda, manzana', 'tofe, gamuza, cardamomo, cedro', 'haba tonka, pachulí', [[100, 0]]],
  ['aquablue', 'Aqua Blue', '', 'Unisex', 'Árabe', '', '#3f8fc0', '', 0, '', '', '', [[100, 0]]],
  ['nitrored', 'Nitro Red', 'Dumont', 'Él', 'Árabe', 'D', '#b3202a', 'Aromática frutal', 2020, 'manzana, lavanda, bergamota', 'sandía, cedro, cálamo', 'ámbar, sándalo, pachulí', [[100, 0]]],
  ['z25', 'Zakat Z 25', 'Zakat', 'Unisex', 'Árabe', '', '#b08d57', '', 2023, 'arándano, bergamota, limón, hojas de violeta', 'cedro, jazmín, lirio de los valles, canela', 'gamuza, almizcle, ámbar, pachulí', [[100, 3495]]],
  ['z33', 'Zakat Z 33', 'Zakat', 'Unisex', 'Árabe', 'N', '#57716b', 'Amaderada', 2023, 'jazmín, orquídea, azafrán', 'ámbar, oud, sándalo', 'almizcle, vetiver, musgo de roble', [[100, 3495]]],
  ['erbapura', 'Erba Pura', 'Xerjoff', 'Unisex', 'Nicho', 'DN', '#d9a441', 'Oriental', 2019, 'naranja, bergamota, limón', 'frutas', 'almizcle blanco, vainilla, ámbar', [[100, 19795]]]
/* precio: [ml, precio, oferta, precio por transferencia]; 0 = por confirmar. foto: 'par' con caja real, 'solo' frasco, '' sin foto */
].map(p => { const ori = { goodgirl: 'par', delina: 'par', kayali: 'par', lionheart: 'par', '9pm': 'par' }; if (p[0] === 'jouri') PRIMEROS = 0; const viejo = PRIMEROS !== 0; return { id: p[0], n: p[1], m: p[2], q: p[3], t: p[4], d: p[5], k: p[6], f: p[7], a: p[8], sa: p[9], co: p[10], fo: p[11], v: p[12] || [[0, 0]], im: viejo ? ori[p[0]] || 'solo' : p[13] || '', nt: p[14] || '', no: [p[9], p[10], p[11]].filter(Boolean).join(', ').split(', ').filter((x, i, a) => x && a.indexOf(x) === i) }; });
const CATEGORIAS = [['Árabe', 'Árabes', 'royalbleu'], ['Nicho', 'Nicho', 'delina'], ['Diseñador', 'Diseñador', 'goodgirl']];

const PORTADA = ['kayali', 'royalbleu', 'lionheart', 'delina', 'goodgirl'];
const OFERTAS = ['royale', '9pmafnan', 'cdnice'];
const VENDIDOS = ['yara', 'khamrah', 'cdn', 'asad'];

/* joyeria: cada pieza nueva es una linea. c: categoria, q: para quien, mt: material */
const JOYAS = [
  { id: 'trebol', n: 'Pulsera de tréboles', c: 'Estilo trébol', q: 'Ella', r: 0 },
  { id: 'tornillos', n: 'Brazalete con tornillos', c: 'Pulseras', q: 'Ella', r: 0 },
  { id: 'clavo', n: 'Brazalete clavo', c: 'Pulseras', q: 'Ella', r: 0 },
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
