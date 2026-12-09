// Product text formatting and Finnish display names.
const finnishNames = {
  'butter eye bun': 'Voisilmäpulla',
  'butter-eye bun': 'Voisilmäpulla',
  'cinnamon roll': 'Korvapuusti',
  'strawberry cake': 'Mansikkakakku',
  'chocolate cake': 'Suklaakakku',
  'coffee': 'Kahvi',
  'tea': 'Tee',
  'donut': 'Munkki',
  'doughnut': 'Munkki',
  'bun': 'Pulla',
  'bread': 'Leipä'
};

const dietCodeAliases = {
  L: ['l', 'lactose-free', 'laktoositon'],
  M: ['m', 'milk-free', 'dairy-free', 'maidoton'],
  GL: ['gl', 'gluten-free', 'gluteeniton']
};

export function safeText(value, fallback = 'Tieto puuttuu') {
  return value == null || value === '' ? fallback : String(value);
}

function finnishName(value) {
  const original = safeText(value, 'Nimetön tuote');
  return finnishNames[original.trim().toLocaleLowerCase('en')] || original;
}

function getDietMarks(item) {
  // Only display marks explicitly supplied by the API; never infer suitability
  // from an ingredient/allergen list.
  const source = [
    item?.dietary,
    item?.dietaryLabels,
    item?.dietary_labels,
    item?.labels,
    item?.specialDiets,
    item?.special_diets
  ].flatMap(value => Array.isArray(value) ? value : value == null ? [] : [value]);

  const normalized = source.map(value => String(value).trim().toLocaleLowerCase('en'));
  return Object.entries(dietCodeAliases)
    .filter(([, aliases]) => aliases.some(alias => normalized.includes(alias)))
    .map(([code]) => code);
}

export function formatItem(item) {
  const name = finnishName(item?.name ?? item?.title);
  const description = safeText(item?.description ?? item?.details, 'Tuotekuvausta ei ole saatavilla.');
  const allergens = Array.isArray(item?.allergens)
    ? item.allergens.filter(value => value != null && value !== '').join(', ')
    : safeText(item?.allergens, '');
  const dietMarks = getDietMarks(item);
  return { name, description, allergens, dietMarks };
}
