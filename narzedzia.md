---
layout: default
title: "DevLab NetTools & Hub"
---

<style>
    :root {
        --nt-mx: 50%;
        --nt-my: 30%;
        --nt-glow: color-mix(in srgb, var(--accent-primary) 24%, transparent);
        --nt-glow-sec: color-mix(in srgb, var(--accent-secondary) 20%, transparent);
        --nt-well: color-mix(in srgb, var(--bg-body) 80%, var(--card-bg));
    }

    @keyframes ntGridPan {
        0% { background-position: 0 0, 0 0; }
        100% { background-position: 44px 44px, 44px 44px; }
    }

    @keyframes ntPulse {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0.2; }
    }

    @keyframes ntCardIn {
        0% { opacity: 0; transform: translateY(18px) scale(0.985); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    .dashboard {
        max-width: 1400px !important;
        padding: 28px 20px 56px !important;
    }

    /* NAGŁÓWEK NARZĘDZI */
    .blog-header {
        position: relative;
        overflow: hidden;
        background:
            radial-gradient(540px circle at var(--nt-mx) var(--nt-my), var(--nt-glow), transparent 62%),
            linear-gradient(155deg, color-mix(in srgb, var(--card-bg) 88%, var(--accent-primary) 12%), var(--card-bg));
        border: 1px solid color-mix(in srgb, var(--accent-primary) 28%, var(--border));
        border-left: 5px solid var(--accent-primary);
        border-radius: 22px;
        padding: 32px 36px;
        margin-bottom: 10px;
        box-shadow: var(--card-shadow);
        animation: ntCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

        .blog-header::before {
            content: "";
            position: absolute;
            inset: 0;
            background-image:
                linear-gradient(to right, color-mix(in srgb, var(--accent-primary) 7%, transparent) 1px, transparent 1px),
                linear-gradient(to bottom, color-mix(in srgb, var(--accent-secondary) 7%, transparent) 1px, transparent 1px);
            background-size: 44px 44px;
            mask-image: radial-gradient(ellipse 85% 85% at 75% 40%, #000 10%, transparent 80%);
            -webkit-mask-image: radial-gradient(ellipse 85% 85% at 75% 40%, #000 10%, transparent 80%);
            animation: ntGridPan 18s linear infinite;
            pointer-events: none;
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
        letter-spacing: 1.8px;
        font-weight: 800;
        background: color-mix(in srgb, var(--accent-primary) 11%, transparent);
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--accent-primary) 30%, transparent);
    }

    .nt-dot {
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background: var(--accent-secondary);
        transform: rotate(45deg);
        animation: ntPulse 2s infinite ease-in-out;
    }

    .blog-title {
        font-family: 'JetBrains Mono', monospace;
        font-size: clamp(1.85rem, 4.2vw, 2.85rem);
        font-weight: 900;
        color: var(--text-main);
        margin: 14px 0 8px 0;
        letter-spacing: -1.2px;
        line-height: 1.08;
    }

        .blog-title span {
            background: linear-gradient(125deg, var(--accent-primary), var(--accent-secondary));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

    .blog-subtitle {
        color: var(--text-muted);
        font-size: 0.82rem;
        font-family: 'JetBrains Mono', monospace;
        letter-spacing: 0.5px;
    }

    .tools-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        margin-top: 24px;
    }

    @media (max-width: 1024px) {
        .tools-grid {
            grid-template-columns: 1fr;
        }
    }

    .tool-card {
        position: relative;
        overflow: hidden;
        background: var(--card-bg, #0c101a);
        border: 1px solid var(--border, rgba(37, 99, 235, 0.2));
        border-left: 4px solid var(--accent-primary);
        border-radius: 20px;
        box-shadow: var(--card-shadow, 0 4px 20px -2px rgba(15, 23, 42, 0.08));
        padding: 28px 30px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s cubic-bezier(0.22, 1.35, 0.36, 1);
        animation: ntCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

        .tool-card:nth-child(2) {
            border-left-color: var(--accent-secondary);
            animation-delay: 80ms;
        }

        .tool-card::after {
            content: "";
            position: absolute;
            inset: 0;
            background: radial-gradient(320px circle at var(--nt-mx) var(--nt-my), var(--nt-glow), transparent 72%);
            opacity: 0;
            transition: opacity 0.25s ease;
            pointer-events: none;
        }

        .tool-card:hover {
            border-color: var(--accent-primary);
            box-shadow: 0 20px 38px -14px var(--nt-glow);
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
        font-size: 1.25rem;
        font-weight: 900;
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
        gap: 8px;
    }

    .tool-label {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.74rem;
        font-weight: 800;
        color: var(--accent-primary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .tool-input, .tool-select {
        background: var(--nt-well);
        border: 1px solid var(--border-strong);
        color: var(--text-main);
        padding: 11px 14px;
        border-radius: 10px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s;
    }

        .tool-input:focus, .tool-select:focus {
            background: var(--card-bg);
            border-color: var(--accent-primary);
            box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-primary) 16%, transparent);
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
        transition: all 0.2s cubic-bezier(0.22, 1.35, 0.36, 1);
    }

        .nt-preset-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
            transform: translateY(-1px);
        }

    .nt-btn-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }

    .tool-btn {
        background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
        color: #ffffff;
        border: none;
        padding: 12px 18px;
        border-radius: 10px;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 800;
        font-size: 0.78rem;
        letter-spacing: 0.5px;
        cursor: pointer;
        text-transform: uppercase;
        transition: transform 0.22s cubic-bezier(0.22, 1.35, 0.36, 1), box-shadow 0.22s ease;
        box-shadow: 0 8px 20px -10px var(--nt-glow);
    }

        .tool-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 14px 26px -10px var(--nt-glow);
        }

        .tool-btn:active {
            transform: scale(0.99);
        }

        .tool-btn.secondary {
            background: var(--nt-well);
            color: var(--text-main);
            border: 1px solid var(--border-strong);
            box-shadow: none;
        }

            .tool-btn.secondary:hover {
                border-color: var(--accent-primary);
                color: var(--accent-primary);
            }

            .tool-btn.secondary.is-copied {
                background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
                border-color: transparent;
                color: #ffffff;
            }

    .tool-results {
        background: var(--nt-well);
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 16px 18px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.82rem;
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .result-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        border-bottom: 1px dashed var(--border);
        padding-bottom: 7px;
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

    @media (max-width: 768px) {
        .dashboard {
            padding: 16px 12px 40px !important;
        }

        .blog-header {
            padding: 24px 20px;
            border-radius: 18px;
        }

        .tool-card {
            padding: 22px 18px;
            border-radius: 16px;
        }

        .nt-btn-row {
            grid-template-columns: 1fr;
        }
    }
</style>

<div class="blog-header" id="ntHero">
    <div class="blog-header-inner">
        <span class="badge-tag"><span class="nt-dot"></span> // NETWORK UTILITIES</span>
        <h1 class="blog-title">Narzędzia Sieciowe &amp; <span>Admin Tools</span></h1>
        <div class="blog-subtitle">// SZYBKIE KALKULATORY IP, CIDR ORAZ GENERATORY BEZPIECZEŃSTWA</div>
    </div>
</div>

<div class="tools-grid">
    <!-- NARZĘDZIE 1: KALKULATOR CIDR / IP -->
    <div class="tool-card nt-fx">
        <div class="tool-header">
            <h3>Kalkulator Podsieci IPv4</h3>
            <p>Wylicz adres sieci, broadcast oraz zakres użytecznych adresów IP dla planowanych VLAN-ów.</p>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="ipInput">Adres IP (np. 192.168.1.15)</label>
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
        <button type="button" class="tool-btn" id="calcBtn">Oblicz podsieć</button>
        <div class="tool-results notranslate" translate="no" id="calcResults">
            <div class="result-row"><span class="result-label">Adres sieci:</span><span class="result-value" id="resNet">192.168.10.0</span></div>
            <div class="result-row"><span class="result-label">Maska dziesiętna:</span><span class="result-value" id="resMask">255.255.255.0</span></div>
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
            <p>Generuj silne, losowe ciągi znaków zabezpieczające kontenery <span class="notranslate" translate="no">Proxmox</span>, bazy danych lub <span class="notranslate" translate="no">SSH</span>.</p>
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
</div>

<script>
    (function () {
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var hero = document.getElementById('ntHero');
        var cards = [].slice.call(document.querySelectorAll('.nt-fx'));

        if (hero && !reduced) {
            hero.addEventListener('pointermove', function (e) {
                var r = hero.getBoundingClientRect();
                hero.style.setProperty('--nt-mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
                hero.style.setProperty('--nt-my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
            }, { passive: true });
        }

        cards.forEach(function (card, idx) {
            card.style.animationDelay = (idx * 80) + 'ms';
            card.addEventListener('pointermove', function (e) {
                var r = card.getBoundingClientRect();
                card.style.setProperty('--nt-mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--nt-my', (e.clientY - r.top) + 'px');
            }, { passive: true });
        });

        // --- KALKULATOR CIDR ---
        function ipToInt(ip) {
            var parts = ip.split('.');
            if (parts.length !== 4) return NaN;
            var acc = 0;
            for (var i = 0; i < 4; i++) {
                if (!/^\d{1,3}$/.test(parts[i])) return NaN;
                var oct = parseInt(parts[i], 10);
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
            var ipStr = document.getElementById('ipInput').value.trim();
            var cidr = parseInt(document.getElementById('cidrSelect').value, 10);

            var ipInt = ipToInt(ipStr);
            if (isNaN(ipInt)) {
                alert('Wprowadź poprawny adres IPv4!');
                return;
            }

            var maskInt = cidr === 0 ? 0 : ((0xFFFFFFFF << (32 - cidr)) >>> 0);
            var netInt = (ipInt & maskInt) >>> 0;
            var broadcastInt = (netInt | (~maskInt >>> 0)) >>> 0;

            var firstHostInt = cidr >= 31 ? netInt : ((netInt + 1) >>> 0);
            var lastHostInt = cidr >= 31 ? broadcastInt : ((broadcastInt > 0 ? broadcastInt - 1 : 0) >>> 0);
            var totalHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : (Math.pow(2, 32 - cidr) - 2);

            document.getElementById('resNet').textContent = intToIp(netInt);
            document.getElementById('resMask').textContent = intToIp(maskInt);
            document.getElementById('resFirst').textContent = intToIp(firstHostInt);
            document.getElementById('resLast').textContent = intToIp(lastHostInt);
            document.getElementById('resBroadcast').textContent = intToIp(broadcastInt);
            document.getElementById('resHosts').textContent = totalHosts;
        }

        document.getElementById('calcBtn').addEventListener('click', calculateSubnet);
        document.getElementById('ipInput').addEventListener('input', calculateSubnet);
        document.getElementById('cidrSelect').addEventListener('change', calculateSubnet);

        calculateSubnet();

        // --- GENERATOR HASEŁ ---
        function generatePassword() {
            var rawLen = parseInt(document.getElementById('passLength').value, 10);
            var length = isNaN(rawLen) ? 24 : Math.min(64, Math.max(8, rawLen));
            document.getElementById('passLength').value = length;

            var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
            var password = '';
            var array = new Uint32Array(length);
            window.crypto.getRandomValues(array);
            for (var i = 0; i < length; i++) {
                password += chars[array[i] % chars.length];
            }
            document.getElementById('generatedPassword').value = password;
        }

        document.querySelectorAll('.nt-preset-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                document.getElementById('passLength').value = btn.getAttribute('data-len');
                generatePassword();
            });
        });

        document.getElementById('genBtn').addEventListener('click', generatePassword);

        document.getElementById('copyBtn').addEventListener('click', function () {
            var passField = document.getElementById('generatedPassword');
            passField.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(passField.value).catch(function () {});
            }
            var btn = document.getElementById('copyBtn');
            var originalText = btn.textContent;
            btn.textContent = 'Skopiowano ✓';
            btn.classList.add('is-copied');
            setTimeout(function () {
                btn.textContent = originalText;
                btn.classList.remove('is-copied');
            }, 1500);
        });

        generatePassword();
    })();
</script>