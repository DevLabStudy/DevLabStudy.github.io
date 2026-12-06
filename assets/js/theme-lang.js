/**
 * DevLabStudy — Theme & Language Controller (v2.0)
 * Obsługa 8 palet kolorystycznych oraz wielojęzyczności (8 języków) z obsługą modalnych okien dialogowych.
 */

(function () {
    'use strict';

    const THEME_ACCENTS = {
        'light-tech': '#1d4ed8',
        'studio-clean': '#2563eb',
        'dark-cyber': '#00d2ff',
        'nord-aurora': '#2dd4bf',
        'amber-gold': '#f59e0b',
        'crimson-oled': '#ef4444',
        'matrix': '#22c55e',
        'retro-paper': '#b45309'
    };

    const THEME_NAMES = {
        'light-tech': 'Light Tech',
        'studio-clean': 'Studio Clean',
        'dark-cyber': 'Dark Cyber',
        'nord-aurora': 'Nord Aurora',
        'amber-gold': 'Amber Gold',
        'crimson-oled': 'Crimson OLED',
        'matrix': 'Matrix',
        'retro-paper': 'Retro Paper'
    };

    const LANG_LABELS = {
        'pl': 'PL',
        'en': 'EN',
        'de': 'DE',
        'fr': 'FR',
        'es': 'ES',
        'it': 'IT',
        'cs': 'CS',
        'uk': 'UK'
    };

    // 1. MOTYW KOLORYSTYCZNY
    function updateDynamicFavicon(themeName) {
        const accent = THEME_ACCENTS[themeName] || '#2563eb';
        const link = document.getElementById('dynamicFavicon');
        if (!link) return;
        const svgIcon = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23090d16'/><rect x='1.5' y='1.5' width='29' height='29' rx='6.5' fill='none' stroke='${accent}' stroke-width='2.5'/><polyline points='8 11 14 16 8 21' fill='none' stroke='${accent}' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/><line x1='16' y1='21' x2='24' y2='21' stroke='%23ffffff' stroke-width='3' stroke-linecap='round'/></svg>`;
        link.type = 'image/svg+xml';
        link.href = 'data:image/svg+xml;base64,' + btoa(svgIcon);
    }

    function applyTheme(themeName) {
        if (!THEME_ACCENTS[themeName]) themeName = 'dark-cyber';

        const themeLink = document.getElementById('theme-stylesheet');
        if (themeLink) {
            const v = themeLink.dataset.version || Date.now();
            themeLink.href = `/assets/themes/${themeName}.css?v=${v}`;
        }
        document.documentElement.setAttribute('data-theme', themeName);

        try {
            localStorage.setItem('devlab_theme', themeName);
        } catch (_) {}

        updateDynamicFavicon(themeName);

        // Aktualizacja etykiet i kart w oknie modalnym
        const activeLabel = document.getElementById('activeThemeLabel');
        if (activeLabel) {
            activeLabel.textContent = THEME_NAMES[themeName] || themeName;
        }

        document.querySelectorAll('[data-set-theme]').forEach(btn => {
            const isMatch = btn.getAttribute('data-set-theme') === themeName;
            btn.classList.toggle('active', isMatch);
            btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });
    }

    // 2. JĘZYK I TŁUMACZENIE (Bridge do Google Translate i DevLabI18n)
    function applyLanguage(langCode) {
        if (!LANG_LABELS[langCode]) langCode = 'pl';

        try {
            localStorage.setItem('devlab_lang', langCode);
        } catch (_) {}

        const activeLangLabel = document.getElementById('activeLangLabel');
        if (activeLangLabel) {
            activeLangLabel.textContent = LANG_LABELS[langCode] || langCode.toUpperCase();
        }

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            const isMatch = btn.getAttribute('data-set-lang') === langCode;
            btn.classList.toggle('active', isMatch);
            btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });

        if (window.DevLabI18n && typeof window.DevLabI18n.applyLanguage === 'function') {
            window.DevLabI18n.applyLanguage(langCode);
        } else {
            // Bezpośredni fallback ciasteczka
            document.cookie = `googtrans=/pl/${langCode};path=/`;
            const host = window.location.hostname;
            if (host.includes('.')) {
                const rootDomain = host.replace(/^www\./, '');
                document.cookie = `googtrans=/pl/${langCode};domain=.${rootDomain};path=/`;
            }
            const combo = document.querySelector('.goog-te-combo');
            if (combo) {
                combo.value = langCode;
                combo.dispatchEvent(new Event('change'));
            }
        }
    }

    // 3. OBSŁUGA OKIEN MODALNYCH (THEME & LANG)
    function initModals() {
        const themeModal = document.getElementById('themeModal');
        const langModal = document.getElementById('langModal');
        const themeBtn = document.getElementById('themeTriggerBtn');
        const langBtn = document.getElementById('langTriggerBtn');

        function openModal(modal, triggerBtn) {
            if (!modal) return;
            // Zamknij drugi jeśli otwarty
            if (modal === themeModal && langModal) closeModal(langModal, langBtn);
            if (modal === langModal && themeModal) closeModal(themeModal, themeBtn);

            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'true');
            document.body.classList.add('modal-open');

            // Skupienie na pierwszym elemencie
            const firstAction = modal.querySelector('button, [tabindex="0"]');
            if (firstAction) firstAction.focus();
        }

        function closeModal(modal, triggerBtn) {
            if (!modal) return;
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');

            if (!themeModal?.classList.contains('is-open') && !langModal?.classList.contains('is-open')) {
                document.body.classList.remove('modal-open');
            }
            if (triggerBtn) triggerBtn.focus();
        }

        if (themeBtn && themeModal) {
            themeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (themeModal.classList.contains('is-open')) {
                    closeModal(themeModal, themeBtn);
                } else {
                    openModal(themeModal, themeBtn);
                }
            });
        }

        if (langBtn && langModal) {
            langBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (langModal.classList.contains('is-open')) {
                    closeModal(langModal, langBtn);
                } else {
                    openModal(langModal, langBtn);
                }
            });
        }

        // Zamknięcie przez kliknięcie w przycisk zamknięcia lub backdrop
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const modal = btn.closest('.settings-modal');
                if (modal === themeModal) closeModal(themeModal, themeBtn);
                if (modal === langModal) closeModal(langModal, langBtn);
            });
        });

        [themeModal, langModal].forEach(modal => {
            if (!modal) return;
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    if (modal === themeModal) closeModal(themeModal, themeBtn);
                    if (modal === langModal) closeModal(langModal, langBtn);
                }
            });
        });

        // Obsługa klawisza Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (themeModal?.classList.contains('is-open')) closeModal(themeModal, themeBtn);
                if (langModal?.classList.contains('is-open')) closeModal(langModal, langBtn);
            }
        });

        // Obsługa wyboru motywu z kart
        document.querySelectorAll('[data-set-theme]').forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const chosen = card.getAttribute('data-set-theme');
                applyTheme(chosen);
                setTimeout(() => closeModal(themeModal, themeBtn), 140);
            });
        });

        // Obsługa wyboru języka z kart
        document.querySelectorAll('[data-set-lang]').forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const chosen = card.getAttribute('data-set-lang');
                applyLanguage(chosen);
                setTimeout(() => closeModal(langModal, langBtn), 140);
            });
        });
    }

    // Start
    const initialTheme = localStorage.getItem('devlab_theme') || 'dark-cyber';
    const initialLang = localStorage.getItem('devlab_lang') || 'pl';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            applyTheme(initialTheme);
            applyLanguage(initialLang);
            initModals();
        });
    } else {
        applyTheme(initialTheme);
        applyLanguage(initialLang);
        initModals();
    }

    // Eksport globalny
    window.DevLabTheme = {
        applyTheme: applyTheme,
        applyLanguage: applyLanguage,
        THEME_ACCENTS: THEME_ACCENTS
    };
})();
