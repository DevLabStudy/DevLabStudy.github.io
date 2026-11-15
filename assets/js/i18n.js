// Lista obsługiwanych języków
const SUPPORTED_LANGS = ['pl', 'en', 'de', 'cs', 'uk'];

// Inicjalizacja ukrytego silnika Google Translate
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'pl',
        includedLanguages: SUPPORTED_LANGS.join(','),
        autoDisplay: false
    }, 'google_translate_element');
}

// Zarządzanie ciasteczkiem tłumaczenia dla subdomen i głównej domeny
function setTranslateCookie(value) {
    const expiry = "expires=Fri, 31 Dec 2030 23:59:59 GMT";
    document.cookie = `googtrans=${value};${expiry};path=/`;

    const host = window.location.hostname;
    if (host.includes('.') && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
        const rootDomain = host.replace(/^www\./, '');
        document.cookie = `googtrans=${value};${expiry};domain=.${rootDomain};path=/`;
    }
}

// Usuwanie ciasteczka przy powrocie do polskiego oryginału
function clearTranslateCookie() {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    const host = window.location.hostname;
    if (host.includes('.') && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
        const rootDomain = host.replace(/^www\./, '');
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${rootDomain}; path=/;`;
    }
}

// Główna funkcja zmieniająca język całej strony
function changeSiteLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = 'pl';

    const selector = document.getElementById('langSelector');
    if (selector) selector.value = lang;
    localStorage.setItem('devlab_lang', lang);

    // Powrót do języka źródłowego (PL)
    if (lang === 'pl') {
        clearTranslateCookie();
        const combo = document.querySelector('.goog-te-combo');
        if (combo && combo.value !== 'pl' && combo.value !== '') {
            combo.value = 'pl';
            combo.dispatchEvent(new Event('change'));
        } else {
            window.location.reload();
        }
        return;
    }

    // Ustawienie docelowego języka
    setTranslateCookie(`/pl/${lang}`);

    // Oczekiwanie na załadowanie kontrolki Google Translate w DOM
    let attempts = 0;
    const poll = setInterval(() => {
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
            combo.value = lang;
            combo.dispatchEvent(new Event('change'));
            clearInterval(poll);
        }
        attempts++;
        if (attempts > 30) clearInterval(poll);
    }, 150);
}

// Automatyczne przywrócenie zapisanego języka po załadowaniu podstrony
document.addEventListener('DOMContentLoaded', () => {
    const selector = document.getElementById('langSelector');
    const savedLang = localStorage.getItem('devlab_lang') || 'pl';

    if (selector) {
        selector.value = savedLang;
        selector.addEventListener('change', (e) => {
            changeSiteLanguage(e.target.value);
        });
    }

    if (savedLang !== 'pl') {
        changeSiteLanguage(savedLang);
    }
});