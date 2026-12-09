import { fetchItems } from './api.js';
import { renderItems } from './render.js';

const list = document.querySelector('#product-list');
const status = document.querySelector('#listing-status');
const search = document.querySelector('#product-search');
const category = document.querySelector('#category-filter');
const sort = document.querySelector('#product-sort');
const clear = document.querySelector('#clear-filters');
const storageKey = 'voisilma-listing-preferences';

let allItems = [];

function savePreferences() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      query: search.value, category: category.value, sortBy: sort.value
    }));
  } catch (error) {
    console.warn('Hakuehtoja ei voitu tallentaa.', error);
  }
}

function restorePreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (!saved) return;
    search.value = typeof saved.query === 'string' ? saved.query : '';
    category.value = ['all', 'pullat', 'kakut', 'juomat'].includes(saved.category) ? saved.category : 'all';
    sort.value = ['name', 'category'].includes(saved.sortBy) ? saved.sortBy : 'name';
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function updateList() {
  const query = search.value.trim().toLocaleLowerCase('fi');
  const selectedCategory = category.value;
  const sortBy = sort.value;
  const filtered = allItems.filter(item => {
    if (!item || typeof item !== 'object') return false;
    const itemCategory = String(item.category ?? '').toLocaleLowerCase('fi');
    const searchable = [item.name, item.title, item.description, item.allergens]
      .flatMap(value => Array.isArray(value) ? value : [value])
      .filter(value => value != null)
      .join(' ').toLocaleLowerCase('fi');
    return (selectedCategory === 'all' || itemCategory === selectedCategory)
      && searchable.includes(query);
  });
  filtered.sort((a, b) => String(a?.[sortBy] ?? a?.name ?? '').localeCompare(
    String(b?.[sortBy] ?? b?.name ?? ''), 'fi'
  ));
  const count = renderItems(list, filtered);
  status.textContent = count
    ? `Näytetään ${count} / ${allItems.length} tuotetta.`
    : 'Yhtään tuotetta ei löytynyt. Muuta hakua tai rajauksia.';
}

async function loadItems() {
  status.textContent = 'Tuotteita ladataan…';
  list.setAttribute('aria-busy', 'true');
  try {
    allItems = await fetchItems();
    allItems = allItems.filter(item => item && typeof item === 'object');
    if (allItems.length === 0) {
      list.replaceChildren();
      status.textContent = 'Tuotteita ei ole tällä hetkellä saatavilla.';
      return;
    }
    restorePreferences();
    updateList();
  } catch (error) {
    list.replaceChildren();
    status.textContent = error instanceof TypeError
      ? 'Yhteyttä palveluun ei saatu. Tarkista yhteys ja yritä uudelleen.'
      : `${error.message} Voit yrittää latausta uudelleen.`;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Yritä uudelleen';
    retry.addEventListener('click', loadItems);
    list.append(retry);
  } finally {
    list.removeAttribute('aria-busy');
  }
}

for (const control of [search, category, sort]) {
  control.addEventListener('input', () => { savePreferences(); updateList(); });
  control.addEventListener('change', () => { savePreferences(); updateList(); });
}
clear.addEventListener('click', () => {
  search.value = '';
  category.value = 'all';
  sort.value = 'name';
  savePreferences();
  updateList();
  search.focus();
});

loadItems();
