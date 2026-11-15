(function () {
    // Tutaj wstawiasz szablony z własnymi tagami afiliacyjnymi (np. &tag=devlabstudy-21 dla Amazon)
    const ALT_STORES = {
        'x-kom.pl': {
            cs: { name: 'Alza.cz', url: 'https://www.alza.cz/search.htm?exps={query}' },
            de: { name: 'Amazon.de', url: 'https://www.amazon.de/s?k={query}' },
            en: { name: 'Amazon', url: 'https://www.amazon.com/s?k={query}' },
            uk: { name: 'Rozetka', url: 'https://rozetka.com.ua/ua/search/?text={query}' }
        },
        'allegro.pl': {
            cs: { name: 'Allegro.cz', url: 'https://allegro.cz/vyhledavani?string={query}' },
            de: { name: 'eBay.de', url: 'https://www.ebay.de/sch/i.html?_nkw={query}' },
            en: { name: 'eBay', url: 'https://www.ebay.com/sch/i.html?_nkw={query}' },
            uk: { name: 'OLX.ua', url: 'https://www.olx.ua/uk/list/q-{query}/' }
        }
    };

    function extractProductQuery(urlObj, linkElement) {
        const text = linkElement.textContent.trim();
        const genericWords = ['tutaj', 'kliknij', 'link', 'x-kom', 'allegro', 'sprawdź', 'zobacz', 'kup'];
        if (text.length > 3 && !genericWords.includes(text.toLowerCase())) {
            return encodeURIComponent(text);
        }

        const pathParts = urlObj.pathname.split('/').filter(Boolean);
        const lastSegment = pathParts[pathParts.length - 1] || '';
        const cleaned = lastSegment
            .replace(/\.html?$/i, '')
            .replace(/^\d+-/, '')
            .replace(/-\d+$/, '')
            .replace(/[-_]+/g, ' ')
            .trim();

        return encodeURIComponent(cleaned || 'hardware');
    }

    function updateAltBadges(lang) {
        // Usuwamy poprzednie doklejone badge przy zmianie języka
        document.querySelectorAll('.geo-alt-badge').forEach(el => el.remove());

        if (lang === 'pl') return;

        document.querySelectorAll('a[href^="http"]').forEach(a => {
            if (a.dataset.noGeo === 'true' || a.classList.contains('geo-alt-badge')) return;

            try {
                const urlObj = new URL(a.href);
                const host = urlObj.hostname.replace(/^www\./, '');
                const matchedDomain = Object.keys(ALT_STORES).find(d => host === d || host.endsWith('.' + d));
                if (!matchedDomain) return;

                const store = ALT_STORES[matchedDomain][lang] || ALT_STORES[matchedDomain]['en'];
                if (!store) return;

                const query = extractProductQuery(urlObj, a);
                const badge = document.createElement('a');
                badge.href = store.url.replace('{query}', query);
                badge.target = '_blank';
                badge.rel = 'noopener noreferrer nofollow';
                badge.className = 'geo-alt-badge notranslate';
                badge.textContent = `[${store.name} ↗]`;
                badge.style.cssText = 'margin-left:6px;font-family:"JetBrains Mono",monospace;font-size:0.72rem;font-weight:800;color:var(--accent-secondary);text-decoration:none;border:1px solid var(--border);padding:2px 6px;border-radius:4px;';

                a.insertAdjacentElement('afterend', badge);
            } catch (e) {}
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const currentLang = localStorage.getItem('devlab_lang') || 'pl';
        updateAltBadges(currentLang);

        const langSelector = document.getElementById('langSelector');
        if (langSelector) {
            langSelector.addEventListener('change', (e) => updateAltBadges(e.target.value));
        }
    });
})();