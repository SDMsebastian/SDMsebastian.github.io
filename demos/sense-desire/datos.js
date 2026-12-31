/* Sense Desire: lista de perfumes (la usan la página y el catálogo) */
const BASE = document.currentScript.src.replace(/datos\.js.*/, '');
/* id, nombre, marca, familia, para quien, tipo, precio */
const FA = {
  oud: ['Oud y especiados', ['Poder', 'Dominio', 'Control'], '#3a2413', [205, 130, 60], ['#8a5628', '#2c190c']],
  vai: ['Vainilla y almizcle', ['Calidez', 'Confort', 'Sensualidad'], '#6b4a2a', [240, 200, 140], ['#c99a63', '#5a3c20']],
  flo: ['Florales', ['Suavidad', 'Feminidad', 'Cercanía'], '#6d2536', [250, 160, 170], ['#c0697a', '#4e1624']],
  cit: ['Cítricos y acuáticos', ['Frescura', 'Energía', 'Libertad'], '#103f49', [140, 215, 225], ['#4d9aa3', '#0d333c']]
};
const PR = [
  ['yara', 'Yara', 'Lattafa', 'vai', 'Ella', 'Árabe', 2895], ['cdn', 'Club de Nuit Intense Man', 'Armaf', 'cit', 'Él', 'Árabe'], ['kayali', 'Eden Juicy Apple 01', 'Kayali', 'flo', 'Ella', 'Nicho'], ['khamrah', 'Khamrah', 'Lattafa', 'vai', 'Unisex', 'Árabe'],
  ['eros', 'Eros', 'Versace', 'cit', 'Él', 'Diseñador'], ['delina', 'Delina', 'Parfums de Marly', 'flo', 'Ella', 'Nicho'], ['asad', 'Asad', 'Lattafa', 'oud', 'Él', 'Árabe'], ['jadore', "J'adore", 'Dior', 'flo', 'Ella', 'Diseñador'],
  ['glory', 'Oud for Glory', 'Lattafa', 'oud', 'Unisex', 'Árabe'], ['eclaire', 'Eclaire', 'Lattafa', 'vai', 'Ella', 'Árabe'], ['hawasice', 'Hawas Ice', 'Rasasi', 'cit', 'Él', 'Árabe'], ['goodgirl', 'Good Girl Blush', 'Carolina Herrera', 'flo', 'Ella', 'Diseñador'],
  ['lionheart', 'Lionheart Man', 'Armaf', 'oud', 'Él', 'Árabe'], ['missdior', 'Miss Dior Blooming Bouquet', 'Dior', 'flo', 'Ella', 'Diseñador'], ['nebras', 'Nebras', 'Lattafa', 'vai', 'Unisex', 'Árabe'], ['hawas', 'Hawas for Him', 'Rasasi', 'cit', 'Él', 'Árabe'],
  ['9pm', '9PM Elixir', 'Afnan', 'oud', 'Él', 'Árabe'], ['gucci', 'Gucci Flora', 'Gucci', 'flo', 'Ella', 'Diseñador'], ['orientica', 'Oud Saffron', 'Orientica', 'oud', 'Unisex', 'Árabe'], ['hawastropical', 'Hawas Tropical', 'Rasasi', 'cit', 'Él', 'Árabe'],
  ['sillage', 'Club de Nuit Sillage', 'Armaf', 'cit', 'Unisex', 'Árabe'], ['ameer', 'Ameer Al Oudh', 'Lattafa', 'oud', 'Unisex', 'Árabe'], ['bharara', 'Bharara Bleu', 'Bharara', 'cit', 'Él', 'Árabe']
].map(p => ({ id: p[0], n: p[1], m: p[2], f: p[3], q: p[4], t: p[5], r: p[6] || 0 }));
