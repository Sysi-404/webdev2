import { API_BASE_URL, API_ITEMS_PATH } from './config.js';

function buildItemsUrl() {
  const url = new URL(API_ITEMS_PATH, API_BASE_URL || window.location.origin);
  // The query string is also used by the course checker when it intercepts API calls.
  url.searchParams.set('limit', '100');
  // Simulointiparametrit ovat vain testausta varten. Poista simulate ja mode
  // selaimen osoiteriviltä ennen E4-tagin luomista.
  const pageParams = new URLSearchParams(window.location.search);
  const simulate = pageParams.get('simulate');
  const mode = pageParams.get('mode');
  if (simulate) url.searchParams.set('simulate', simulate);
  if (mode) url.searchParams.set('mode', mode);
  return url;
}

export async function fetchItems({ signal } = {}) {
  const response = await fetch(buildItemsUrl(), {
    headers: { Accept: 'application/json' },
    signal
  });

  if (response.status === 429) {
    const retryAfter = response.headers.get('Retry-After');
    throw new Error(retryAfter
      ? `Palvelu on kiireinen. Yritä uudelleen ${retryAfter} sekunnin kuluttua.`
      : 'Palvelu on kiireinen. Yritä hetken kuluttua uudelleen.');
  }
  if (!response.ok) {
    throw new Error(`Tuotteiden lataus epäonnistui (HTTP ${response.status}). Yritä myöhemmin uudelleen.`);
  }

  const payload = await response.json();
  if (payload == null) throw new Error('Palvelu palautti tyhjän vastauksen. Yritä uudelleen.');
  const items = Array.isArray(payload) ? payload : payload.items ?? payload.products ?? payload.data;
  if (!Array.isArray(items)) throw new Error('Palvelun vastaus ei sisältänyt tuotelistaa.');
  return items;
}
