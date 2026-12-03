'use strict';

const searchInput = document.querySelector('#product-search');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#product-sort');
const productList = document.querySelector('#product-list');
const listingStatus = document.querySelector('#listing-status');

let products = [];

function renderProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase('fi');
    const category = categoryFilter.value;
    const sortBy = sortSelect.value;

    const visibleProducts = products
        .filter(product => category === 'all' || product.category === category)
        .filter(product => `${product.name} ${product.description} ${product.allergens.join(' ')}`
            .toLocaleLowerCase('fi').includes(query))
        .sort((a, b) => a[sortBy].localeCompare(b[sortBy], 'fi'));

    productList.replaceChildren();
    for (const product of visibleProducts) {
        const item = document.createElement('li');
        const title = document.createElement('h4');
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
    listingStatus.textContent = `Näytetään ${visibleProducts.length} / ${products.length} tuotetta.`;
}

async function loadProducts() {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.products)) throw new Error('Tuotelista puuttuu.');
        products = data.products;
        renderProducts();
    } catch (error) {
        listingStatus.textContent = 'Tuotteiden lataus epäonnistui. Avaa sivu VS Coden Live Serverillä.';
        console.error('Tuotteiden lataus epäonnistui:', error);
    }
}

searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);
sortSelect.addEventListener('change', renderProducts);
loadProducts();
