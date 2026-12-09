import { API_BASE_URL, API_ITEMS_PATH, CUSTOMER, TEST } from './config.js';

function buildItemsUrl() {
  // API_BASE_URL ends with "/" and API_ITEMS_PATH has no leading slash.
  const url = new URL(`${API_BASE_URL}${API_ITEMS_PATH}`);

  url.searchParams.set('customer', String(CUSTOMER));
  url.searchParams.set('limit', '100');

  // Optional course test simulations. Keep TEST empty for normal use.
  const pageParams = new URLSearchParams(window.location.search);
  const simulate = TEST || pageParams.get('simulate') || pageParams.get('mode');
  if (simulate) url.searchParams.set('simulate', simulate);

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
  if (payload == null) {
    throw new Error('Palvelu palautti tyhjän vastauksen. Yritä uudelleen.');
  }

  const items = Array.isArray(payload)
    ? payload
    : payload.items ?? payload.products ?? payload.data;

  if (!Array.isArray(items)) {
    throw new Error('Palvelun vastaus ei sisältänyt tuotelistaa.');
  }

  return items;
}
