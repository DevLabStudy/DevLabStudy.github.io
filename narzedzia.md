---
layout: default
title: "DevLab NetTools & Hub"
---

<style>
    .dashboard {
        max-width: 1400px !important;
        padding: 40px 20px !important;
    }

    .tools-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
        margin-top: 25px;
    }

    @media (max-width: 1024px) {
        .tools-grid {
            grid-template-columns: 1fr;
        }
    }

    .tool-card {
        background: var(--card-bg, #0c101a);
        border: 1px solid var(--border, rgba(37, 99, 235, 0.2));
        border-radius: 12px;
        box-shadow: var(--card-shadow, 0 4px 20px -2px rgba(15, 23, 42, 0.08));
        padding: 30px;
        backdrop-filter: blur(10px);
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .tool-header h3 {
        color: var(--text-main);
        font-size: 1.25rem;
        font-weight: 800;
        margin: 0 0 6px 0;
        font-family: 'JetBrains Mono', monospace;
    }

    .tool-header p {
        color: var(--text-muted);
        font-size: 0.85rem;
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
        font-size: 0.78rem;
        font-weight: 700;
        color: var(--accent-primary);
        text-transform: uppercase;
    }

    .tool-input, .tool-select {
        background: var(--bg-body);
        border: 1px solid var(--border);
        color: var(--text-main);
        padding: 10px 14px;
        border-radius: 8px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem;
        outline: none;
        transition: border-color 0.2s;
    }

    .tool-input:focus, .tool-select:focus {
        border-color: var(--accent-primary);
    }

    .tool-btn {
        background: var(--accent-primary);
        color: #ffffff;
        border: none;
        padding: 12px 20px;
        border-radius: 8px;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 800;
        font-size: 0.8rem;
        cursor: pointer;
        text-transform: uppercase;
        transition: opacity 0.2s, transform 0.1s;
    }

    .tool-btn:hover {
        opacity: 0.9;
        transform: translateY(-1px);
    }

    .tool-results {
        background: rgba(100, 116, 139, 0.05);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 16px;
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
        border-bottom: 1px solid var(--border);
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
        color: var(--text-main);
        font-weight: 700;
    }
</style>

<div class="blog-header">
    <span class="badge-tag">// NETWORK UTILITIES</span>
    <h1 class="blog-title">Narzędzia Sieciowe &amp; Admin Tools</h1>
    <div class="blog-subtitle">// SZYBKIE KALKULATORY IP, CIDR ORAZ GENERATORY BEZPIECZEŃSTWA</div>
</div>

<div class="tools-grid">
    <!-- NARZĘDZIE 1: KALKULATOR CIDR / IP -->
    <div class="tool-card">
        <div class="tool-header">
            <h3>Kalkulator Podsieci IPv4</h3>
            <p>Wylicz adres sieci, broadcast oraz zakres użytecznych adresów IP dla planowanych VLAN-ów.</p>
        </div>
        
        <div class="tool-form-group">
            <label class="tool-label" for="ipInput">Adres IP (np. 192.168.1.15)</label>
            <input type="text" id="ipInput" class="tool-input" value="192.168.10.50">
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="cidrSelect">Maska Podsieci (CIDR)</label>
            <select id="cidrSelect" class="tool-select">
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
        <button class="tool-btn" id="calcBtn">Oblicz podsieć</button>
        <div class="tool-results" id="calcResults">
            <div class="result-row"><span class="result-label">Adres sieci:</span><span class="result-value" id="resNet">192.168.10.0</span></div>
            <div class="result-row"><span class="result-label">Maska dziesiętna:</span><span class="result-value" id="resMask">255.255.255.0</span></div>
            <div class="result-row"><span class="result-label">Pierwszy host:</span><span class="result-value" id="resFirst">192.168.10.1</span></div>
            <div class="result-row"><span class="result-label">Ostatni host:</span><span class="result-value" id="resLast">192.168.10.254</span></div>
            <div class="result-row"><span class="result-label">Broadcast:</span><span class="result-value" id="resBroadcast">192.168.10.255</span></div>
            <div class="result-row"><span class="result-label">Liczba hostów:</span><span class="result-value" id="resHosts">254</span></div>
        </div>
    </div>
    <!-- NARZĘDZIE 2: GENERATOR HASEŁ / KLUCZY -->
    <div class="tool-card">
        <div class="tool-header">
            <h3>Generator Haseł / Kluczy</h3>
            <p>Generuj silne, losowe ciągi znaków zabezpieczające kontenery Proxmox, bazy danych lub SSH.</p>
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="passLength">Długość klucza (znaki)</label>
            <input type="number" id="passLength" class="tool-input" value="24" min="8" max="64">
        </div>
        <div class="tool-form-group">
            <label class="tool-label" for="generatedPassword">Wygenerowany ciąg:</label>
            <input type="text" id="generatedPassword" class="tool-input" readonly style="font-weight: 700; color: var(--accent-primary);">
        </div>
        <button class="tool-btn" id="genBtn">Generuj nowy klucz</button>
        <button class="tool-btn" id="copyBtn" style="background: rgba(100,116,139,0.1); color: var(--text-main); border: 1px solid var(--border);">Kopiuj do schowka</button>
    </div>
</div>

<script>
    // --- KALKULATOR CIDR ---
    function ipToInt(ip) {
        return ip.split('.').reduce((acc, octet) => ((acc << 8) + parseInt(octet, 10)) >>> 0, 0);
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

        const ipInt = ipToInt(ipStr);
        if (isNaN(ipInt)) {
            alert('Wprowadź poprawny adres IPv4!');
            return;
        }

        const maskInt = cidr === 0 ? 0 : (~((1 << (32 - cidr)) - 1)) >>> 0;
        const netInt = (ipInt & maskInt) >>> 0;
        const broadcastInt = (netInt | ~maskInt) >>> 0;
        
        let firstHostInt = cidr >= 31 ? netInt : netInt + 1;
        let lastHostInt = cidr >= 31 ? broadcastInt : broadcastInt - 1;
        let totalHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : (Math.pow(2, 32 - cidr) - 2);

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
        const length = parseInt(document.getElementById('passLength').value, 10) || 24;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
        let password = '';
        const array = new Uint32Array(length);
        window.crypto.getRandomValues(array);
        for (let i = 0; i < length; i++) {
            password += chars[array[i] % chars.length];
        }
        document.getElementById('generatedPassword').value = password;
    }

    document.getElementById('genBtn').addEventListener('click', generatePassword);
    
    document.getElementById('copyBtn').addEventListener('click', () => {
        const passField = document.getElementById('generatedPassword');
        passField.select();
        navigator.clipboard.writeText(passField.value);
        const btn = document.getElementById('copyBtn');
        const originalText = btn.textContent;
        btn.textContent = 'Skopiowano do schowka!';
        setTimeout(() => { btn.textContent = originalText; }, 1500);
    });

    generatePassword();
</script>