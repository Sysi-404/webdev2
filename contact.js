'use strict';

const form = document.querySelector('#contact-form');
const statusBox = document.querySelector('#form-status');
const storageKey = 'voisilma-contact-draft';
const ownerEmail = 'hassan@voisilmaleipomo.com';
const fields = [...form.querySelectorAll('input, select, textarea')];

function errorMessageFor(field) {
    const validity = field.validity;
    const label = field.labels?.[0]?.textContent.trim().replace(' *', '') || 'Kenttä';
    if (validity.valueMissing) return `${label} on pakollinen.`;
    if (validity.typeMismatch) return 'Tarkista sähköpostiosoitteen muoto.';
    if (validity.tooShort) return `Kirjoita vähintään ${field.minLength} merkkiä.`;
    if (validity.tooLong) return `Kirjoita enintään ${field.maxLength} merkkiä.`;
    if (validity.patternMismatch) return 'Tarkista puhelinnumero.';
    return 'Tarkista tämän kentän sisältö.';
}

function showError(field, message) {
    document.getElementById(`${field.id}-error`).textContent = message;
    field.setAttribute('aria-invalid', 'true');
}
function clearError(field) {
    document.getElementById(`${field.id}-error`).textContent = '';
    field.removeAttribute('aria-invalid');
}
function saveDraft() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(new FormData(form))));
    } catch (error) {
        console.warn('Luonnosta ei voitu tallentaa selaimeen.', error);
    }
}
function restoreDraft() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (!saved) return;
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
        if (field.validity.valid) clearError(field);
        else {
            showError(field, errorMessageFor(field));
            firstInvalid ||= field;
        }
    }
    if (firstInvalid) {
        statusBox.textContent = 'Lomakkeessa on virheitä. Korjaa ensin ensimmäinen virhe.';
        firstInvalid.focus();
        return;
    }
    const data = Object.fromEntries(new FormData(form));
    const subject = `Yhteydenotto Voisilmältä: ${data.subject}`;
    const body = [
        `Nimi: ${data.name}`,
        `Sähköposti: ${data.email}`,
        `Puhelin: ${data.phone || 'Ei annettu'}`,
        `Aihe: ${data.subject}`,
        '',
        'Viesti:',
        data.message
    ].join('\n');
    const mailto = `mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    statusBox.textContent = `Sähköpostiohjelmasi avataan. Viesti on osoitettu omistajalle (${ownerEmail}). Tarkista viesti ja paina sähköpostiohjelmassa Lähetä.`;
    localStorage.removeItem(storageKey);
    window.location.href = mailto;
});
form.addEventListener('input', event => {
    const field = event.target;
    if (field.matches('input, textarea, select')) {
        if (field.getAttribute('aria-invalid') === 'true' && field.validity.valid) clearError(field);
        saveDraft();
    }
});
form.addEventListener('change', saveDraft);
form.addEventListener('reset', () => {
    fields.forEach(clearError);
    statusBox.textContent = 'Lomake tyhjennettiin.';
    localStorage.removeItem(storageKey);
});
restoreDraft();
