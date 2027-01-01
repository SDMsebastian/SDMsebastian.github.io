/* Sense Desire: lista de perfumes (la usan la página y el catálogo) */
const BASE = document.currentScript.src.replace(/datos\.js.*/, '');
/* id, nombre, marca, familia, para quien, tipo, precio */
const FA = {
  oud: ['Oud y especiados', ['Poder', 'Dominio', 'Control'], '#D8C3A0', [205, 130, 60], ['#FFFFFF', '#D8C3A0']],
  vai: ['Vainilla y almizcle', ['Calidez', 'Confort', 'Sensualidad'], '#E5D5B8', [226, 178, 104], ['#FFFFFF', '#E5D5B8']],
  flo: ['Florales', ['Suavidad', 'Feminidad', 'Cercanía'], '#F3EBDD', [240, 150, 160], ['#FFFFFF', '#F0E2C8']],
  cit: ['Cítricos y acuáticos', ['Frescura', 'Energía', 'Libertad'], '#EAE5DC', [130, 196, 206], ['#FFFFFF', '#DED6C6']]
};
const PR = [
  ['yara', 'Yara', 'Lattafa', 'vai', 'Ella', 'Árabe', 2895], ['cdn', 'Club de Nuit Intense Man', 'Armaf', 'cit', 'Él', 'Árabe'], ['kayali', 'Eden Juicy Apple 01', 'Kayali', 'flo', 'Ella', 'Nicho'], ['khamrah', 'Khamrah', 'Lattafa', 'vai', 'Unisex', 'Árabe'],
  ['eros', 'Eros', 'Versace', 'cit', 'Él', 'Diseñador'], ['delina', 'Delina', 'Parfums de Marly', 'flo', 'Ella', 'Nicho'], ['asad', 'Asad', 'Lattafa', 'oud', 'Él', 'Árabe'], ['jadore', "J'adore", 'Dior', 'flo', 'Ella', 'Diseñador'],
  ['glory', 'Oud for Glory', 'Lattafa', 'oud', 'Unisex', 'Árabe'], ['eclaire', 'Eclaire', 'Lattafa', 'vai', 'Ella', 'Árabe'], ['hawasice', 'Hawas Ice', 'Rasasi', 'cit', 'Él', 'Árabe'], ['goodgirl', 'Good Girl Blush', 'Carolina Herrera', 'flo', 'Ella', 'Diseñador'],
  ['lionheart', 'Lionheart Man', 'Armaf', 'oud', 'Él', 'Árabe'], ['missdior', 'Miss Dior Blooming Bouquet', 'Dior', 'flo', 'Ella', 'Diseñador'], ['nebras', 'Nebras', 'Lattafa', 'vai', 'Unisex', 'Árabe'], ['hawas', 'Hawas for Him', 'Rasasi', 'cit', 'Él', 'Árabe'],
  ['9pm', '9PM Elixir', 'Afnan', 'oud', 'Él', 'Árabe'], ['gucci', 'Gucci Flora', 'Gucci', 'flo', 'Ella', 'Diseñador'], ['orientica', 'Oud Saffron', 'Orientica', 'oud', 'Unisex', 'Árabe'], ['hawastropical', 'Hawas Tropical', 'Rasasi', 'cit', 'Él', 'Árabe'],
  ['sillage', 'Club de Nuit Sillage', 'Armaf', 'cit', 'Unisex', 'Árabe'], ['ameer', 'Ameer Al Oudh', 'Lattafa', 'oud', 'Unisex', 'Árabe'], ['bharara', 'Bharara Bleu', 'Bharara', 'cit', 'Él', 'Árabe']
].map(p => ({ id: p[0], n: p[1], m: p[2], f: p[3], q: p[4], t: p[5], r: p[6] || 0 }));
