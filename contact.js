'use strict';

const form = document.querySelector('#contact-form');
const statusBox = document.querySelector('#form-status');
const storageKey = 'voisilma-contact-draft';

const fields = [...form.querySelectorAll('input, select, textarea')];

function errorMessageFor(field) {
    const validity = field.validity;
    const label = field.labels?.[0]?.textContent.trim() || 'Kenttä';

    if (validity.valueMissing) return `${label.replace(' *', '')} on pakollinen.`;
    if (validity.typeMismatch) return 'Tarkista sähköpostiosoitteen muoto.';
    if (validity.tooShort) return `Kirjoita vähintään ${field.minLength} merkkiä.`;
    if (validity.tooLong) return `Kirjoita enintään ${field.maxLength} merkkiä.`;
    if (validity.patternMismatch) return 'Tarkista puhelinnumero. Käytä numeroita ja sallittuja välimerkkejä.';
    return 'Tarkista tämän kentän sisältö.';
}

function showError(field, message) {
    document.querySelector(`#${field.id}-error`).textContent = message;
    field.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    document.querySelector(`#${field.id}-error`).textContent = '';
    field.removeAttribute('aria-invalid');
}

function saveDraft() {
    const data = Object.fromEntries(new FormData(form));
    try {
        localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
        console.warn('Luonnosta ei voitu tallentaa selaimeen.', error);
    }
}

function restoreDraft() {
    try {
        const savedText = localStorage.getItem(storageKey);
        if (!savedText) return;
        const saved = JSON.parse(savedText);
        for (const [name, value] of Object.entries(saved)) {
            const field = form.elements.namedItem(name);
            if (field && typeof value === 'string') field.value = value;
        }
        statusBox.textContent = 'Aiempi luonnos palautettiin tähän lomakkeeseen.';
    } catch (error) {
        localStorage.removeItem(storageKey);
        console.warn('Tallennettua luonnosta ei voitu lukea.', error);
    }
}

form.addEventListener('submit', event => {
    event.preventDefault();

    let firstInvalid = null;
    for (const field of fields) {
        if (field.validity.valid) {
            clearError(field);
        } else {
            showError(field, errorMessageFor(field));
            firstInvalid ??= field;
        }
    }

    if (firstInvalid) {
        statusBox.textContent = 'Lomakkeessa on korjattavia kohtia. Tarkista virheilmoitukset.';
        firstInvalid.focus();
        return;
    }

    const data = Object.fromEntries(new FormData(form));
    const safeName = data.name.trim();
    const safeSubject = data.subject;
    localStorage.removeItem(storageKey);
    form.reset();
    statusBox.textContent = `Kiitos, ${safeName}! Yhteydenottopyyntösi (${safeSubject}) on valmis. Sitä ei ole lähetetty.`;
});

form.addEventListener('input', event => {
    const field = event.target;
    if (field.matches('input, textarea, select')) {
        if (field.getAttribute('aria-invalid') === 'true' && field.validity.valid) {
            clearError(field);
        }
        saveDraft();
    }
});

form.addEventListener('change', saveDraft);

form.addEventListener('reset', () => {
    for (const field of fields) clearError(field);
    statusBox.textContent = 'Lomake tyhjennettiin.';
    localStorage.removeItem(storageKey);
});

restoreDraft();
console.log('contact.js is loaded');
