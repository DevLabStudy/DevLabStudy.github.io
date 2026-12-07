/**
 * DevLabStudy — Internationalization & Google Translate Engine
 * Obsługa 8 języków: PL, EN, FR, DE, ES, IT, CS, UK
 * Automatyczna detekcja preferencji przeglądarki i tłumaczenie strony przez Google Translate.
 */
(function () {
    const SUPPORTED_LANGS = ['pl', 'en', 'fr', 'de', 'es', 'it', 'cs', 'uk'];
    const LANG_NAMES = {
        pl: 'Polski',
        en: 'English',
        de: 'Deutsch',
        fr: 'Français',
        es: 'Español',
        it: 'Italiano',
        cs: 'Čeština',
        uk: 'Українська'
    };
    let pendingTargetLang = null;
    let translationTimer = null;

    function setLanguageStatus(message) {
        const status = document.getElementById('languageStatus');
        if (status) status.textContent = message;
    }

    function setHtmlLang(lang) {
        document.documentElement.lang = SUPPORTED_LANGS.includes(lang) ? lang : 'pl';
    }

    function hasExternalServicesConsent() {
        return Boolean(window.DevLabCookieConsent && window.DevLabCookieConsent.hasMediaConsent());
    }

    function applyGoogTransCookie(lang) {
        const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'pl';
        const expiry = "expires=Fri, 31 Dec 2030 23:59:59 GMT";
        const domains = [null];
        if (window.location.hostname && window.location.hostname !== 'localhost') {
            domains.push(window.location.hostname);
            const root = window.location.hostname.replace(/^www\./, '');
            if (root.includes('.')) domains.push(`.${root}`);
        }

        if (safeLang === 'pl') {
            domains.forEach(domain => {
                const domainPart = domain ? `; domain=${domain}` : '';
                document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
            });
            return;
        }

        const value = `/pl/${safeLang}`;
        domains.forEach(domain => {
            const domainPart = domain ? `; domain=${domain}` : '';
            document.cookie = `googtrans=${value}; ${expiry}; path=/${domainPart}`;
        });
    }

    function triggerGoogTransSelect(lang) {
        const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'pl';
        const gtCombo = document.querySelector('.goog-te-combo');
        if (!gtCombo) return false;

        const hasOption = Array.from(gtCombo.options || []).some(opt => opt.value === safeLang);
        if (!hasOption && safeLang !== 'pl') return false;

        if (gtCombo.value !== safeLang) {
            gtCombo.value = safeLang;
            gtCombo.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return true;
    }

    window.googleTranslateElementInit = function googleTranslateElementInit() {
        if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) return;
        if (window.gtWidgetInitialized) {
            if (pendingTargetLang) triggerGoogTransSelect(pendingTargetLang);
            return;
        }
        window.gtWidgetInitialized = true;

        new window.google.translate.TranslateElement({
            pageLanguage: 'pl',
            includedLanguages: SUPPORTED_LANGS.join(','),
            autoDisplay: false
        }, 'google_translate_element');

        if (pendingTargetLang) {
            setTimeout(() => {
                if (triggerGoogTransSelect(pendingTargetLang)) pendingTargetLang = null;
            }, 100);
        }
    };

    function loadGoogleTranslateScript() {
        if (window.gtScriptLoaded) {
            if (window.google && window.google.translate && !window.gtWidgetInitialized) {
                window.googleTranslateElementInit();
            }
            return;
        }
        window.gtScriptLoaded = true;

        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        s.onerror = () => {
            window.gtScriptLoaded = false;
            if (translationTimer) {
                clearInterval(translationTimer);
                translationTimer = null;
            }
            setLanguageStatus('Tłumaczenie jest chwilowo niedostępne. Spróbuj ponownie później.');
        };
        document.body.appendChild(s);
    }

    function applyLanguageSelection(lang) {
        const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'pl';
        if (translationTimer) {
            clearInterval(translationTimer);
            translationTimer = null;
        }

        pendingTargetLang = safeLang;
        try {
            localStorage.setItem('devlab_lang', safeLang);
        } catch (_) {}

        const selector = document.getElementById('langSelector');
        if (selector && selector.value !== safeLang) {
            selector.value = safeLang;
        }

        if (safeLang === 'pl') {
            setHtmlLang('pl');
            applyGoogTransCookie('pl');
            pendingTargetLang = null;
            if (document.body.classList.contains('translated-ltr')) location.reload();
            setLanguageStatus('Wybrano język: Polski.');
            return;
        }

        if (!hasExternalServicesConsent()) {
            setHtmlLang('pl');
            setLanguageStatus('Aby przetłumaczyć stronę, włącz osadzone media i usługi zewnętrzne w ustawieniach prywatności.');
            return;
        }

        setHtmlLang(safeLang);
        applyGoogTransCookie(safeLang);
        setLanguageStatus(`Tłumaczenie na język: ${LANG_NAMES[safeLang]}.`);
        loadGoogleTranslateScript();

        if (triggerGoogTransSelect(safeLang)) {
            pendingTargetLang = null;
            setLanguageStatus(`Język strony: ${LANG_NAMES[safeLang]}.`);
            return;
        }

        let attempts = 0;
        const maxAttempts = 35;
        translationTimer = setInterval(() => {
            attempts++;
            if (triggerGoogTransSelect(safeLang)) {
                pendingTargetLang = null;
                clearInterval(translationTimer);
                translationTimer = null;
                setLanguageStatus(`Język strony: ${LANG_NAMES[safeLang]}.`);
            } else if (attempts >= maxAttempts) {
                clearInterval(translationTimer);
                translationTimer = null;
                setLanguageStatus('Nie udało się załadować tłumaczenia. Sprawdź połączenie i spróbuj ponownie.');
            }
        }, 150);
    }

    function detectVisitorLang() {
        const browserLangs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || ''];
        const normalized = browserLangs.map(l => (l || '').toLowerCase().split('-')[0]).filter(Boolean);
        for (const code of normalized) {
            if (SUPPORTED_LANGS.includes(code)) return code;
        }
        return 'en';
    }

    function initI18n() {
        const langSelector = document.getElementById('langSelector');
        let storedLang = null;
        try {
            storedLang = localStorage.getItem('devlab_lang');
        } catch (_) {}

        const isBot = Boolean(navigator.webdriver)
            || /bot|crawl|spider|lighthouse|pagespeed|gtmetrix|headless|ptst/i.test(navigator.userAgent);

        let activeLang = storedLang && SUPPORTED_LANGS.includes(storedLang) ? storedLang : null;
        if (!activeLang && !isBot) {
            activeLang = detectVisitorLang();
        }
        activeLang = activeLang || 'pl';
        pendingTargetLang = activeLang;
        const externalServicesAllowed = hasExternalServicesConsent();
        setHtmlLang(activeLang === 'pl' || externalServicesAllowed ? activeLang : 'pl');

        if (langSelector) {
            langSelector.value = activeLang;
            langSelector.addEventListener('change', e => applyLanguageSelection(e.target.value));
        }

        if (!isBot) {
            try {
                localStorage.setItem('devlab_lang', activeLang);
            } catch (_) {}
            applyGoogTransCookie(activeLang === 'pl' || externalServicesAllowed ? activeLang : 'pl');
        }

        if (activeLang !== 'pl' && externalServicesAllowed) {
            applyLanguageSelection(activeLang);
        } else if (activeLang !== 'pl') {
            setLanguageStatus('Wybrany język wymaga zgody na osadzone media i usługi zewnętrzne.');
        }
    }

    document.addEventListener('devlab:media-consent-changed', event => {
        const selector = document.getElementById('langSelector');
        const selectedLang = selector && selector.value || pendingTargetLang || 'pl';
        if (event.detail && event.detail.allowed) {
            if (selectedLang !== 'pl') applyLanguageSelection(selectedLang);
            return;
        }
        applyGoogTransCookie('pl');
        if (document.body.classList.contains('translated-ltr')) {
            location.reload();
        } else {
            setHtmlLang('pl');
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initI18n);
    } else {
        initI18n();
    }

    // Eksport pomocniczy do globalnego obiektu
    window.DevLabI18n = {
        applyLanguage: applyLanguageSelection,
        supportedLanguages: SUPPORTED_LANGS
    };
})();
