---
layout: default
title: "DevLab NetTools & Hub"
---

<style>
    :root {
        --nt-mx: 50%;
        --nt-my: 30%;
        --nt-glow: color-mix(in srgb, var(--accent-primary) 16%, transparent);
        --nt-well: color-mix(in srgb, var(--bg-body) 78%, var(--card-bg));
        --nt-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .dashboard {
        max-width: 1400px !important;
        padding: 20px 16px 48px !important;
    }

    /* NAGŁÓWEK NARZĘDZI */
    .blog-header {
        position: relative;
        overflow: hidden;
        background:
            radial-gradient(520px circle at var(--nt-mx) var(--nt-my), var(--nt-glow), transparent 65%),
            var(--card-bg);
        border: 1px solid var(--border-strong);
        border-left: 4px solid var(--accent-primary);
        border-radius: 18px;
        padding: 26px 30px;
        margin-bottom: 10px;
        box-shadow: var(--card-shadow);
    }

    .blog-header-inner {
        position: relative;
        z-index: 2;
    }

    .badge-tag {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.72rem;
        color: var(--accent-primary);
        text-transform: uppercase;
        letter-spacing: 0.8px;
        font-weight: 800;
        background: color-mix(in srgb, var(--accent-primary) 10%, transparent);
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--accent-primary) 26%, transparent);
    }

    .nt-dot {
        width: 7px;
        height: 7px;
        border-radius: 2px;
        background: var(--accent-secondary);
        transform: rotate(45deg);
    }

    .blog-title {
        font-family: 'JetBrains Mono', monospace;
        font-size: clamp(1.8rem, 4vw, 2.75rem);
        font-weight: 900;
        color: var(--text-main);
        margin: 12px 0 8px 0;
        letter-spacing: -0.02em;
        line-height: 1.1;
    }

        .blog-title span {
            color: var(--accent-primary);
        }

    .blog-subtitle {
        color: var(--text-muted);
        font-size: 0.8rem;
        font-family: 'JetBrains Mono', monospace;
        letter-spacing: 0.4px;
    }

    .tools-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-top: 20px;
    }

    @media (max-width: 1024px) {
        .tools-grid {
            grid-template-columns: 1fr;
        }
    }

    .tool-card {
        position: relative;
        overflow: hidden;
        background: var(--card-bg);
        border: 1px solid var(--border);
        border-left: 4px solid var(--accent-primary);
        border-radius: 16px;
        box-shadow: var(--card-shadow);
        padding: 22px 24px;
        display: flex;
        flex-direction: column;
        gap: 15px;
        transition: border-color 0.18s var(--nt-ease), box-shadow 0.18s var(--nt-ease);
    }

        .tool-card:nth-child(even) {
            border-left-color: var(--accent-secondary);
        }

        .tool-card::after {
            content: "";
            position: absolute;
            inset: 0;
            background: radial-gradient(300px circle at var(--nt-mx) var(--nt-my), var(--nt-glow), transparent 72%);
            opacity: 0;
            transition: opacity 0.2s var(--nt-ease);
            pointer-events: none;
        }

        .tool-card:hover {
            border-color: var(--accent-primary);
            box-shadow: 0 12px 26px -12px rgba(15, 23, 42, 0.28);
        }

            .tool-card:hover::after {
                opacity: 1;
            }

        .tool-card > * {
            position: relative;
            z-index: 2;
        }

    .tool-header h3 {
        color: var(--text-main);
        font-size: 1.16rem;
        font-weight: 800;
        margin: 0 0 6px 0;
        font-family: 'JetBrains Mono', monospace;
    }

    .tool-header p {
        color: var(--text-muted);
        font-size: 0.86rem;
        line-height: 1.55;
        margin: 0;
        font-family: 'Inter', sans-serif;
    }

    .tool-form-group {
        display: flex;
        flex-direction: column;
        gap: 7px;
    }

    .tool-label {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.72rem;
        font-weight: 800;
        color: var(--accent-primary);
        text-transform: uppercase;
        letter-spacing: 0.4px;
    }

    .tool-input, .tool-select {
        background: var(--nt-well);
        border: 1px solid var(--border-strong);
        color: var(--text-main);
        padding: 10px 13px;
        border-radius: 10px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.84rem;
        outline: none;
        transition: border-color 0.16s var(--nt-ease), background-color 0.16s var(--nt-ease);
    }

        .tool-input:focus, .tool-select:focus {
            background: var(--card-bg);
            border-color: var(--accent-primary);
        }

    .nt-len-presets {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 2px;
    }

    .nt-preset-btn {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.7rem;
        font-weight: 800;
        padding: 5px 10px;
        border-radius: 8px;
        border: 1px solid var(--border-strong);
        background: var(--nt-well);
        color: var(--text-muted);
        cursor: pointer;
        transition: color 0.16s var(--nt-ease), border-color 0.16s var(--nt-ease);
    }

        .nt-preset-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
        }

    .nt-btn-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }

    .tool-btn {
        background: var(--accent-primary);
        color: #ffffff;
        border: none;
        padding: 11px 16px;
        border-radius: 10px;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 800;
        font-size: 0.76rem;
        letter-spacing: 0.4px;
        cursor: pointer;
        text-transform: uppercase;
        transition: transform 0.16s var(--nt-ease), opacity 0.16s var(--nt-ease);
    }

        .tool-btn:hover {
            transform: translateY(-2px);
            opacity: 0.94;
        }

        .tool-btn.secondary {
            background: var(--nt-well);
            color: var(--text-main);
            border: 1px solid var(--border-strong);
        }

            .tool-btn.secondary:hover {
                border-color: var(--accent-primary);
                color: var(--accent-primary);
                opacity: 1;
            }

            .tool-btn.secondary.is-copied {
                background: var(--accent-primary);
                border-color: var(--accent-primary);
                color: #ffffff;
            }

    .tool-results {
        background: var(--nt-well);
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 14px 16px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.8rem;
        display: flex;
        flex-direction: column;
        gap: 7px;
    }

    .result-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        border-bottom: 1px dashed var(--border);
        padding-bottom: 6px;
    }

        .result-row:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }

    .result-label {
        color: var(--text-muted);
    }

    .result-value {
        color: var(--accent-secondary);
        font-weight: 800;
        text-align: right;
        word-break: break-word;
    }

    .tool-error {
        color: #dc2626;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.76rem;
        font-weight: 700;
        min-height: 18px;
    }

    @media (max-width: 768px) {
        .dashboard {
            padding: 14px 10px 36px !important;
        }

        .blog-header {
            padding: 20px 18px;
            border-radius: 14px;
        }

        .tool-card {
            padding: 18px 16px;
            border-radius: 14px;
        }

        .nt-btn-row {
            grid-template-columns: 1fr;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            animation: none !important;
            transition: none !important;
        }
    }
</style>

<div class="blog-header" id="ntHero">
    <div class="blog-header-inner">
        <span class="badge-tag"><span class="nt-dot" aria-hidden="true"></span> // NETWORK UTILITIES</span>
        <h1 class="blog-title">Narzędzia Sieciowe &amp; <span>Admin Tools</span></h1>
        <div class="blog-subtitle">// KALKULATORY IP, VLAN, GENERATORY KLUCZY I KONWERTERY</div>
    </div>
</div>

<div class="tools-grid">
    <!-- NARZĘDZIE 1: KALKULATOR CIDR / IP -->
    <div class="tool-card nt-fx">
        <div class="tool-header">
            <h3>Kalkulator Podsieci IPv4</h3>
            <p>Wylicz adres sieci, broadcast, maskę wildcard oraz zakres użytecznych adresów IP dla podsieci i VLAN-ów.</p>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="ipInput">Adres IP (np. 192.168.10.50)</label>
            <input type="text" id="ipInput" class="tool-input notranslate" translate="no" value="192.168.10.50">
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="cidrSelect">Maska Podsieci (CIDR)</label>
            <select id="cidrSelect" class="tool-select notranslate" translate="no">
                <option value="32">/32 (255.255.255.255 - 1 host)</option>
                <option value="30">/30 (255.255.255.252 - 2 hosty)</option>
                <option value="29">/29 (255.255.255.248 - 6 hostów)</option>
                <option value="28">/28 (255.255.255.240 - 14 hostów)</option>
                <option value="27">/27 (255.255.255.224 - 30 hostów)</option>
                <option value="26">/26 (255.255.255.192 - 62 hosty)</option>
                <option value="25">/25 (255.255.255.128 - 126 hostów)</option>
                <option value="24" selected>/24 (255.255.255.0 - 254 hosty)</option>
                <option value="23">/23 (255.255.254.0 - 510 hostów)</option>
                <option value="22">/22 (255.255.252.0 - 1022 hosty)</option>
                <option value="20">/20 (255.255.240.0 - 4094 hosty)</option>
                <option value="16">/16 (255.255.0.0 - 65534 hosty)</option>
            </select>
        </div>
        <div class="tool-error" id="ipError" role="status" aria-live="polite"></div>
        <button type="button" class="tool-btn" id="calcBtn">Oblicz podsieć</button>
        <div class="tool-results notranslate" translate="no" id="calcResults">
            <div class="result-row"><span class="result-label">Adres sieci:</span><span class="result-value" id="resNet">192.168.10.0</span></div>
            <div class="result-row"><span class="result-label">Maska dziesiętna:</span><span class="result-value" id="resMask">255.255.255.0</span></div>
            <div class="result-row"><span class="result-label">Wildcard mask:</span><span class="result-value" id="resWildcard">0.0.0.255</span></div>
            <div class="result-row"><span class="result-label">Pierwszy host:</span><span class="result-value" id="resFirst">192.168.10.1</span></div>
            <div class="result-row"><span class="result-label">Ostatni host:</span><span class="result-value" id="resLast">192.168.10.254</span></div>
            <div class="result-row"><span class="result-label">Broadcast:</span><span class="result-value" id="resBroadcast">192.168.10.255</span></div>
            <div class="result-row"><span class="result-label">Liczba hostów:</span><span class="result-value" id="resHosts">254</span></div>
        </div>
    </div>
    <!-- NARZĘDZIE 2: GENERATOR HASEŁ / KLUCZY -->
    <div class="tool-card nt-fx">
        <div class="tool-header">
            <h3>Generator Haseł / Kluczy</h3>
            <p>Generuj losowe ciągi znaków pod kontenery <span class="notranslate" translate="no">Proxmox</span>, usługi sieciowe, bazy danych lub klucze dostępu.</p>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="passLength">Długość klucza (znaki)</label>
            <input type="number" id="passLength" class="tool-input notranslate" translate="no" value="24" min="8" max="64">
            <div class="nt-len-presets" aria-label="Szybkie długości klucza">
                <button type="button" class="nt-preset-btn notranslate" translate="no" data-len="16">16</button>
                <button type="button" class="nt-preset-btn notranslate" translate="no" data-len="24">24</button>
                <button type="button" class="nt-preset-btn notranslate" translate="no" data-len="32">32</button>
                <button type="button" class="nt-preset-btn notranslate" translate="no" data-len="48">48</button>
            </div>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="generatedPassword">Wygenerowany ciąg:</label>
            <input type="text" id="generatedPassword" class="tool-input notranslate" translate="no" readonly style="font-weight: 800; color: var(--accent-primary);">
        </div>
        <div class="nt-btn-row">
            <button type="button" class="tool-btn" id="genBtn">Generuj nowy klucz</button>
            <button type="button" class="tool-btn secondary" id="copyBtn">Kopiuj do schowka</button>
        </div>
    </div>
    <!-- NARZĘDZIE 3: KALKULATOR VLAN / 802.1Q -->
    <div class="tool-card nt-fx">
        <div class="tool-header">
            <h3>Kalkulator VLAN (<span class="notranslate" translate="no">802.1Q</span>)</h3>
            <p>Sprawdź klasę <span class="notranslate" translate="no">VLAN</span>, format tagu <span class="notranslate" translate="no">802.1Q</span> oraz typowe przypisanie podsieci w labie.</p>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="vlanIdInput">Numer VLAN ID (1–4094)</label>
            <input type="number" id="vlanIdInput" class="tool-input notranslate" translate="no" value="20" min="1" max="4094">
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="vlanBaseOctet">Baza podsieci /24 (trzeci oktet 192.168.X.0)</label>
            <input type="number" id="vlanBaseOctet" class="tool-input notranslate" translate="no" value="20" min="0" max="255">
        </div>
        <div class="tool-results notranslate" translate="no" id="vlanResults">
            <div class="result-row"><span class="result-label">Zakres VLAN:</span><span class="result-value" id="vlanRange">Normalny (1–1005)</span></div>
            <div class="result-row"><span class="result-label">Tag 802.1Q (HEX):</span><span class="result-value" id="vlanHex">0x0014</span></div>
            <div class="result-row"><span class="result-label">Proponowana podsieć:</span><span class="result-value" id="vlanSubnet">192.168.20.0/24</span></div>
            <div class="result-row"><span class="result-label">Brama domyślna (.1):</span><span class="result-value" id="vlanGw">192.168.20.1</span></div>
        </div>
    </div>
    <!-- NARZĘDZIE 4: KONWERTER TEKSTU / KODOWANIA -->
    <div class="tool-card nt-fx">
        <div class="tool-header">
            <h3>Konwerter Tekstu &amp; Kodowania</h3>
            <p>Szybka konwersja między zwykłym tekstem a formatami <span class="notranslate" translate="no">Base64</span>, <span class="notranslate" translate="no">Hex</span>, binarnym oraz <span class="notranslate" translate="no">URL</span>.</p>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="convMode">Tryb konwersji</label>
            <select id="convMode" class="tool-select notranslate" translate="no">
                <option value="b64-enc">Tekst → Base64</option>
                <option value="b64-dec">Base64 → Tekst</option>
                <option value="hex-enc">Tekst → Hex</option>
                <option value="hex-dec">Hex → Tekst</option>
                <option value="bin-enc">Tekst → Binarnie (UTF-8)</option>
                <option value="url-enc">Tekst → URL Encode</option>
            </select>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="convInput">Wejście</label>
            <input type="text" id="convInput" class="tool-input notranslate" translate="no" value="devlabstudy.ovh">
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="convOutput">Wynik</label>
            <input type="text" id="convOutput" class="tool-input notranslate" translate="no" readonly>
        </div>
        <div class="nt-btn-row">
            <button type="button" class="tool-btn" id="convRunBtn">Przelicz</button>
            <button type="button" class="tool-btn secondary" id="convCopyBtn">Kopiuj wynik</button>
        </div>
    </div>
</div>

<script>
    (function () {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const hero = document.getElementById('ntHero');
        const cards = Array.from(document.querySelectorAll('.nt-fx'));

        if (hero && !reduced) {
            hero.addEventListener('pointermove', (e) => {
                const r = hero.getBoundingClientRect();
                hero.style.setProperty('--nt-mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
                hero.style.setProperty('--nt-my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
            }, { passive: true });
        }

        cards.forEach((card) => {
            if (reduced) return;
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--nt-mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--nt-my', (e.clientY - r.top) + 'px');
            }, { passive: true });
        });

        // --- 1. KALKULATOR CIDR ---
        function ipToInt(ip) {
            const parts = ip.split('.');
            if (parts.length !== 4) return NaN;
            let acc = 0;
            for (let i = 0; i < 4; i++) {
                if (!/^\d{1,3}$/.test(parts[i])) return NaN;
                const oct = parseInt(parts[i], 10);
                if (oct < 0 || oct > 255) return NaN;
                acc = ((acc * 256) + oct) >>> 0;
            }
            return acc >>> 0;
        }

        function intToIp(int) {
            return [
                (int >>> 24) & 255,
                (int >>> 16) & 255,
                (int >>> 8) & 255,
                int & 255
            ].join('.');
        }

        function calculateSubnet() {
            const ipStr = document.getElementById('ipInput').value.trim();
            const cidr = parseInt(document.getElementById('cidrSelect').value, 10);
            const errEl = document.getElementById('ipError');
            const ipInt = ipToInt(ipStr);

            if (isNaN(ipInt)) {
                if (errEl) errEl.textContent = 'Podaj poprawny adres IPv4 (np. 192.168.10.50).';
                return;
            }
            if (errEl) errEl.textContent = '';

            const maskInt = cidr === 0 ? 0 : ((0xFFFFFFFF << (32 - cidr)) >>> 0);
            const wildcardInt = (~maskInt) >>> 0;
            const netInt = (ipInt & maskInt) >>> 0;
            const broadcastInt = (netInt | wildcardInt) >>> 0;

            const firstHostInt = cidr >= 31 ? netInt : ((netInt + 1) >>> 0);
            const lastHostInt = cidr >= 31 ? broadcastInt : ((broadcastInt > 0 ? broadcastInt - 1 : 0) >>> 0);
            const totalHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : (Math.pow(2, 32 - cidr) - 2);

            document.getElementById('resNet').textContent = intToIp(netInt);
            document.getElementById('resMask').textContent = intToIp(maskInt);
            document.getElementById('resWildcard').textContent = intToIp(wildcardInt);
            document.getElementById('resFirst').textContent = intToIp(firstHostInt);
            document.getElementById('resLast').textContent = intToIp(lastHostInt);
            document.getElementById('resBroadcast').textContent = intToIp(broadcastInt);
            document.getElementById('resHosts').textContent = String(totalHosts);
        }

        document.getElementById('calcBtn').addEventListener('click', calculateSubnet);
        document.getElementById('ipInput').addEventListener('input', calculateSubnet);
        document.getElementById('cidrSelect').addEventListener('change', calculateSubnet);
        calculateSubnet();

        // --- 2. GENERATOR HASEŁ ---
        function generatePassword() {
            const rawLen = parseInt(document.getElementById('passLength').value, 10);
            const length = isNaN(rawLen) ? 24 : Math.min(64, Math.max(8, rawLen));
            document.getElementById('passLength').value = length;

            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
            let password = '';
            const array = new Uint32Array(length);
            window.crypto.getRandomValues(array);
            for (let i = 0; i < length; i++) {
                password += chars[array[i] % chars.length];
            }
            document.getElementById('generatedPassword').value = password;
        }

        document.querySelectorAll('.nt-preset-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.getElementById('passLength').value = btn.getAttribute('data-len');
                generatePassword();
            });
        });

        document.getElementById('genBtn').addEventListener('click', generatePassword);

        document.getElementById('copyBtn').addEventListener('click', async () => {
            const passField = document.getElementById('generatedPassword');
            const btn = document.getElementById('copyBtn');
            const originalText = btn.textContent;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(passField.value);
                }
            } catch (_) {}
            btn.textContent = 'Skopiowano ✓';
            btn.classList.add('is-copied');
            setTimeout(() => {
                btn.textContent = originalText;
                btn.classList.remove('is-copied');
            }, 1500);
        });

        generatePassword();

        // --- 3. KALKULATOR VLAN ---
        function calculateVlan() {
            const rawId = parseInt(document.getElementById('vlanIdInput').value, 10);
            const vlanId = isNaN(rawId) ? 20 : Math.min(4094, Math.max(1, rawId));
            const rawOct = parseInt(document.getElementById('vlanBaseOctet').value, 10);
            const oct = isNaN(rawOct) ? vlanId % 255 : Math.min(255, Math.max(0, rawOct));

            let rangeLabel = 'Normalny (1–1005)';
            if (vlanId === 1) rangeLabel = 'Domyślny / Management (VLAN 1)';
            else if (vlanId >= 1002 && vlanId <= 1005) rangeLabel = 'Rezerwa legacy (1002–1005)';
            else if (vlanId > 1005) rangeLabel = 'Rozszerzony / Extended (1006–4094)';

            document.getElementById('vlanRange').textContent = rangeLabel;
            document.getElementById('vlanHex').textContent = '0x' + vlanId.toString(16).toUpperCase().padStart(4, '0');
            document.getElementById('vlanSubnet').textContent = '192.168.' + oct + '.0/24';
            document.getElementById('vlanGw').textContent = '192.168.' + oct + '.1';
        }

        document.getElementById('vlanIdInput').addEventListener('input', calculateVlan);
        document.getElementById('vlanBaseOctet').addEventListener('input', calculateVlan);
        calculateVlan();

        // --- 4. KONWERTER TEKSTU / KODOWANIA ---
        function runConverter() {
            const mode = document.getElementById('convMode').value;
            const input = document.getElementById('convInput').value || '';
            const outEl = document.getElementById('convOutput');
            const encoder = new TextEncoder();
            const decoder = new TextDecoder();

            try {
                if (mode === 'b64-enc') {
                    const bytes = encoder.encode(input);
                    let bin = '';
                    bytes.forEach((b) => { bin += String.fromCharCode(b); });
                    outEl.value = btoa(bin);
                } else if (mode === 'b64-dec') {
                    const bin = atob(input.trim());
                    const bytes = new Uint8Array(bin.length);
                    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                    outEl.value = decoder.decode(bytes);
                } else if (mode === 'hex-enc') {
                    const bytes = encoder.encode(input);
                    outEl.value = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join(' ');
                } else if (mode === 'hex-dec') {
                    const clean = input.replace(/[^0-9a-fA-F]/g, '');
                    if (clean.length % 2 !== 0) {
                        outEl.value = 'Nieparzysta liczba znaków HEX';
                        return;
                    }
                    const bytes = new Uint8Array(clean.length / 2);
                    for (let i = 0; i < clean.length; i += 2) {
                        bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
                    }
                    outEl.value = decoder.decode(bytes);
                } else if (mode === 'bin-enc') {
                    const bytes = encoder.encode(input);
                    outEl.value = Array.from(bytes).map((b) => b.toString(2).padStart(8, '0')).join(' ');
                } else if (mode === 'url-enc') {
                    outEl.value = encodeURIComponent(input);
                }
            } catch (_) {
                outEl.value = 'Błąd konwersji wejścia';
            }
        }

        document.getElementById('convMode').addEventListener('change', runConverter);
        document.getElementById('convInput').addEventListener('input', runConverter);
        document.getElementById('convRunBtn').addEventListener('click', runConverter);

        document.getElementById('convCopyBtn').addEventListener('click', async () => {
            const outField = document.getElementById('convOutput');
            const btn = document.getElementById('convCopyBtn');
            const originalText = btn.textContent;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(outField.value);
                }
            } catch (_) {}
            btn.textContent = 'Skopiowano ✓';
            btn.classList.add('is-copied');
            setTimeout(() => {
                btn.textContent = originalText;
                btn.classList.remove('is-copied');
            }, 1500);
        });

        runConverter();
    })();
</script>