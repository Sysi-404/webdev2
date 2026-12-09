// Puhdas muotoilumoduuli: ei DOMia eikä verkkopyyntöjä.
export function safeText(value, fallback = 'Tieto puuttuu') {
  return value == null || value === '' ? fallback : String(value);
}

export function formatItem(item) {
  const name = safeText(item?.name ?? item?.title, 'Nimetön tuote');
  const description = safeText(item?.description ?? item?.details, 'Tuotekuvausta ei ole saatavilla.');
  const allergens = Array.isArray(item?.allergens)
    ? item.allergens.filter(value => value != null && value !== '').join(', ')
    : safeText(item?.allergens, '');
  return { name, description, allergens };
}
