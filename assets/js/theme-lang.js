// 1. INICJALIZACJA MOTYWU
const themeLink = document.getElementById('theme-stylesheet');
const themeSelector = document.getElementById('themeSelector');
const savedTheme = localStorage.getItem('devlab_theme') || 'light-tech';

function setTheme(themeName) {
    if (themeLink) {
        themeLink.href = `/assets/themes/${themeName}.css`;
    }
    localStorage.setItem('devlab_theme', themeName);
    if (themeSelector) {
        themeSelector.value = themeName;
    }
}

setTheme(savedTheme);

if (themeSelector) {
    themeSelector.addEventListener('change', (e) => setTheme(e.target.value));
}

// 2. SILNIK TŁUMACZENIA CAŁEJ STRONY (Google Translate Bridge)
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'pl',
        includedLanguages: 'pl,en,de,cs,uk',
        autoDisplay: false
    }, 'google_translate_element');
}

function setCookie(name, value) {
    document.cookie = `${name}=${value};path=/`;
    // Ustawienie także dla głównej domeny, jeśli strona działa na subdomenie lub www
    const host = window.location.hostname;
    if (host.includes('.')) {
        const rootDomain = host.replace(/^www\./, '');
        document.cookie = `${name}=${value};domain=.${rootDomain};path=/`;
    }
}

function applyFullPageLanguage(lang) {
    const langSelector = document.getElementById('langSelector');
    if (langSelector) langSelector.value = lang;
    localStorage.setItem('devlab_lang', lang);

    if (lang === 'pl') {
        // Przywrócenie oryginału (PL)
        setCookie('googtrans', '/pl/pl');
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
            combo.value = 'pl';
            combo.dispatchEvent(new Event('change'));
        } else {
            window.location.reload();
        }
        return;
    }

    setCookie('googtrans', `/pl/${lang}`);

    // Czekamy aż ukryty widget Google Translate załaduje listę języków
    let attempts = 0;
    const interval = setInterval(() => {
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
            combo.value = lang;
            combo.dispatchEvent(new Event('change'));
            clearInterval(interval);
        }
        attempts++;
        if (attempts > 25) clearInterval(interval);
    }, 200);
}

document.addEventListener('DOMContentLoaded', () => {
    const langSelector = document.getElementById('langSelector');
    const savedLang = localStorage.getItem('devlab_lang') || 'pl';

    if (langSelector) {
        langSelector.value = savedLang;
        langSelector.addEventListener('change', (e) => {
            applyFullPageLanguage(e.target.value);
        });
    }

    if (savedLang !== 'pl') {
        applyFullPageLanguage(savedLang);
    }
});