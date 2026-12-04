/**
 * Scribd Premium Downloader
 * Popup Logic with i18n
 * @version 2.7.0
 */

// I18n is loaded from libs/i18n.js

function updateUI(lang) {
    if (!window.I18n || !window.I18n[lang]) return;

    const t = window.I18n[lang].popup;

    document.getElementById('txt-title').innerText = t.title;
    document.getElementById('txt-subtitle').innerText = t.subtitle;
    document.getElementById('txt-status').innerText = t.status;

    // innerHTML en todos los steps porque las traducciones pueden tener etiquetas <strong>
    document.getElementById('txt-step1').innerHTML = t.step1;
    document.getElementById('txt-step2').innerHTML = t.step2;
    document.getElementById('txt-step3').innerHTML = t.step3;
    document.getElementById('txt-footer').innerText = t.footer;

    // Toggle Buttons
    document.querySelectorAll('.lang-btn').forEach(b =>
        b.classList.toggle('active', b.id === 'btn-' + lang));
}

document.addEventListener('DOMContentLoaded', () => {
    // Load saved preference
    chrome.storage.local.get(['language'], (result) => {
        const lang = result.language || window.I18n.detect(); // Default: browser language
        updateUI(lang);
    });

    // Listeners
    document.querySelectorAll('.lang-btn').forEach(b => {
        const lang = b.id.replace('btn-', '');
        b.addEventListener('click', () => {
            chrome.storage.local.set({ language: lang }, () => updateUI(lang));
        });
    });
});
