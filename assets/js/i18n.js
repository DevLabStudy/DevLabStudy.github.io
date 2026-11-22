/**
 * DevLabStudy — Internationalization & Google Translate Engine
 * Obsługa 8 języków: PL, EN, FR, DE, ES, IT, CS, UK
 * Automatyczna detekcja języka gościa, synchronizacja ciasteczka googtrans
 * oraz bezpieczny fallback z obsługą robotów indeksujących (SEO-safe).
 */
(function () {
    const SUPPORTED_LANGS = ['pl', 'en', 'fr', 'de', 'es', 'it', 'cs', 'uk'];
    let pendingTargetLang = null;

    function setHtmlLang(lang) {
        document.documentElement.lang = SUPPORTED_LANGS.includes(lang) ? lang : 'pl';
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
        s.onerror = () => { window.gtScriptLoaded = false; };
        document.body.appendChild(s);
    }

    function applyLanguageSelection(lang, options = {}) {
        const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'pl';
        const shouldReloadIfNeeded = Boolean(options.reloadIfNeeded);

        pendingTargetLang = safeLang;
        setHtmlLang(safeLang);
        try {
            localStorage.setItem('devlab_lang', safeLang);
        } catch (_) {}
        applyGoogTransCookie(safeLang);

        const selector = document.getElementById('langSelector');
        if (selector && selector.value !== safeLang) {
            selector.value = safeLang;
        }

        if (safeLang === 'pl') {
            if (triggerGoogTransSelect('pl')) {
                pendingTargetLang = null;
                if (shouldReloadIfNeeded && document.body.classList.contains('translated-ltr')) {
                    location.reload();
                }
            } else if (shouldReloadIfNeeded) {
                location.reload();
            }
            return;
        }

        loadGoogleTranslateScript();

        if (triggerGoogTransSelect(safeLang)) {
            pendingTargetLang = null;
            return;
        }

        let attempts = 0;
        const maxAttempts = 35;
        const timer = setInterval(() => {
            attempts++;
            if (triggerGoogTransSelect(safeLang)) {
                pendingTargetLang = null;
                clearInterval(timer);
            } else if (attempts >= maxAttempts) {
                clearInterval(timer);
                if (shouldReloadIfNeeded) {
                    location.reload();
                }
            }
        }, 150);
    }

    function getTimeZone() {
        try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) { return ''; }
    }

    function detectVisitorLang() {
        const browserLangs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || ''];
        const normalized = browserLangs.map(l => (l || '').toLowerCase().split('-')[0]).filter(Boolean);
        const tz = getTimeZone();
        for (const code of normalized) {
            if (SUPPORTED_LANGS.includes(code)) {
                if (code === 'en' && tz === 'Europe/Paris' && !normalized.includes('fr')) return 'fr';
                if (code === 'en' && tz === 'Europe/Warsaw' && !normalized.includes('pl')) return 'pl';
                return code;
            }
        }
        if (tz === 'Europe/Warsaw') return 'pl';
        if (tz === 'Europe/Paris') return 'fr';
        if (tz === 'Europe/Prague') return 'cs';
        return 'en';
    }

    function initI18n() {
        const langSelector = document.getElementById('langSelector');
        let storedLang = null;
        try {
            storedLang = localStorage.getItem('devlab_lang');
        } catch (_) {}

        const isBot = Boolean(navigator.webdriver)
            || !navigator.languages
            || navigator.languages.length === 0
            || /bot|crawl|spider|lighthouse|pagespeed|gtmetrix|headless|ptst/i.test(navigator.userAgent);

        let activeLang = storedLang && SUPPORTED_LANGS.includes(storedLang) ? storedLang : null;
        if (!activeLang && !isBot) {
            activeLang = detectVisitorLang();
            try {
                localStorage.setItem('devlab_lang', activeLang);
            } catch (_) {}
            applyGoogTransCookie(activeLang);
        }
        activeLang = activeLang || 'pl';
        pendingTargetLang = activeLang;
        setHtmlLang(activeLang);

        if (langSelector) {
            if (Array.from(langSelector.options).some(o => o.value === activeLang)) {
                langSelector.value = activeLang;
            }
            langSelector.addEventListener('focus', loadGoogleTranslateScript, { once: true });
            langSelector.addEventListener('change', (e) => {
                applyLanguageSelection(e.target.value || 'pl', { reloadIfNeeded: true });
            });
        }

        if (activeLang !== 'pl' || document.cookie.includes('googtrans=')) {
            loadGoogleTranslateScript();
        }
    }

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
