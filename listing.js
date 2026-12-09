'use strict';

const searchInput = document.querySelector('#product-search');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#product-sort');
const productList = document.querySelector('#product-list');
const listingStatus = document.querySelector('#listing-status');
const clearButton = document.querySelector('#clear-filters');
const storageKey = 'voisilma-listing-preferences';
let products = [];

function savePreferences() {
    localStorage.setItem(storageKey, JSON.stringify({
        query: searchInput.value,
        category: categoryFilter.value,
        sortBy: sortSelect.value
    }));
}
function restorePreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (!saved) return;
        searchInput.value = saved.query || '';
        categoryFilter.value = saved.category || 'all';
        sortSelect.value = saved.sortBy || 'name';
    } catch (error) {
        localStorage.removeItem(storageKey);
    }
}
function renderProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase('fi');
    const category = categoryFilter.value;
    const sortBy = sortSelect.value;
    const visible = products
        .filter(product => category === 'all' || product.category === category)
        .filter(product => `${product.name} ${product.description} ${product.allergens.join(' ')}`
            .toLocaleLowerCase('fi').includes(query))
        .sort((a, b) => a[sortBy].localeCompare(b[sortBy], 'fi'));
    productList.replaceChildren();
    for (const product of visible) {
        const item = document.createElement('li');
        const title = document.createElement('h3');
        const description = document.createElement('p');
        const allergens = document.createElement('p');
        title.textContent = product.name;
        description.textContent = product.description;
        allergens.textContent = product.allergens.length
            ? `Allergeenit: ${product.allergens.join(', ')}`
            : 'Ilmoitetut allergeenit: ei listattuja';
        item.append(title, description, allergens);
        productList.append(item);
    }
    listingStatus.textContent = `Näytetään ${visible.length} / ${products.length} tuotetta.`;
}
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.products)) throw new Error('Tuotelista puuttuu.');
        products = data.products;
        restorePreferences();
        renderProducts();
    } catch (error) {
        listingStatus.textContent = 'Tuotteiden lataus epäonnistui. Avaa sivu VS Coden Live Serverillä.';
        console.error(error);
    }
}
[searchInput, categoryFilter, sortSelect].forEach(control => {
    control.addEventListener('input', () => { savePreferences(); renderProducts(); });
    control.addEventListener('change', () => { savePreferences(); renderProducts(); });
});
clearButton.addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = 'all';
    sortSelect.value = 'name';
    savePreferences();
    renderProducts();
    searchInput.focus();
});
loadProducts();
