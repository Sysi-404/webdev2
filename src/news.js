import { CUSTOMER } from './config.js';

const newsContainer = document.querySelector('#news');
const storageKey = 'voisilma-read-news';

function getReadNews() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
        return new Set(Array.isArray(saved) ? saved : []);
    } catch {
        return new Set();
    }
}

function saveReadNews(readNews) {
    try {
        localStorage.setItem(storageKey, JSON.stringify([...readNews]));
    } catch {
        // The news still works if browser storage is unavailable.
    }
}

function formatDate(dateString) {
    const parts = String(dateString || '').split('-');
    if (parts.length !== 3) return String(dateString || '');
    const [year, month, day] = parts;
    return `${Number(day)}.${Number(month)}.${year}`;
}

function renderNews(items) {
    const readNews = getReadNews();
    newsContainer.replaceChildren();

    if (items.length === 0) {
        const empty = document.createElement('p');
        empty.textContent = 'Uutisia ei ole tällä hetkellä saatavilla.';
        newsContainer.append(empty);
        return;
    }

    items.slice(0, 3).forEach((item) => {
        const article = document.createElement('article');
        article.className = 'news-item';
        article.dataset.id = String(item.id ?? '');
        article.dataset.read = String(readNews.has(String(item.id)));

        const date = document.createElement('p');
        date.className = 'news-date';
        date.textContent = formatDate(item.date);

        const title = document.createElement('h3');
        title.textContent = String(item.title ?? '');

        const text = document.createElement('p');
        text.textContent = String(item.text ?? '');

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'news-read-button';
        button.textContent = article.dataset.read === 'true' ? 'Merkitty luetuksi' : 'Merkitse luetuksi';
        button.disabled = article.dataset.read === 'true';
        button.addEventListener('click', () => {
            article.dataset.read = 'true';
            button.textContent = 'Merkitty luetuksi';
            button.disabled = true;
            readNews.add(String(item.id));
            saveReadNews(readNews);
        });

        article.append(date, title, text, button);
        newsContainer.append(article);
    });
}

async function loadNews() {
    newsContainer.setAttribute('aria-busy', 'true');
    const loading = document.createElement('p');
    loading.textContent = 'Uutisia ladataan...';
    newsContainer.replaceChildren(loading);

    const url = new URL('/briefer/api/v1/news', 'https://vectorsigma.org');
    url.searchParams.set('customer', String(CUSTOMER));
    url.searchParams.set('lang', 'fi');

    // Course task test cases: ?simulate=new and ?simulate=500
    const params = new URLSearchParams(window.location.search);
    const simulation = params.get('simulate');
    if (simulation === 'new' || simulation === '500') {
        url.searchParams.set('simulate', simulation);
    }

    try {
        const response = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!response.ok) {
            throw new Error(`Uutisten lataus epäonnistui (HTTP ${response.status}).`);
        }

        const payload = await response.json();
        if (!payload || !Array.isArray(payload.items)) {
            throw new Error('Uutispalvelun vastaus ei ollut kelvollinen.');
        }

        const items = [...payload.items].sort((a, b) =>
            String(b.date || '').localeCompare(String(a.date || ''))
        );
        renderNews(items);
    } catch (error) {
        const message = document.createElement('p');
        message.className = 'news-error';
        message.textContent = 'Uutisia ei voitu ladata juuri nyt. Muu sivusto toimii normaalisti.';
        newsContainer.replaceChildren(message);
        console.error('News loading failed:', error);
    } finally {
        newsContainer.setAttribute('aria-busy', 'false');
    }
}

loadNews();
