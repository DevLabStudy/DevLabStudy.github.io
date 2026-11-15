---
layout: default
title: "Linux Sandbox Terminal"
---

<style>
    .terminal-page-container {
        max-width: 1360px;
        margin: 40px auto 60px auto;
        padding: 0 24px;
    }

    .terminal-header {
        margin-bottom: 30px;
        border-bottom: 1px dashed var(--border);
        padding-bottom: 20px;
    }

    .badge-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.75rem;
        color: var(--accent-primary);
        text-transform: uppercase;
        letter-spacing: 2px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent-primary) 10%, transparent);
        padding: 4px 10px;
        border-radius: 4px;
        border: 1px solid color-mix(in srgb, var(--accent-primary) 30%, transparent);
    }

    .terminal-title {
        font-size: 2.2rem;
        font-weight: 900;
        color: var(--text-main);
        margin: 15px 0 10px 0;
        letter-spacing: -1px;
    }

    .terminal-subtitle {
        color: var(--text-muted);
        font-size: 0.85rem;
        font-family: 'JetBrains Mono', monospace;
    }

    .iframe-wrapper {
        background: var(--card-bg);
        border: 1px solid var(--border);
        border-radius: 12px;
        box-shadow: var(--card-shadow);
        overflow: hidden;
        backdrop-filter: blur(10px);
        position: relative;
    }

    .iframe-top-bar {
        background: var(--card-bg);
        border-bottom: 1px solid var(--border);
        padding: 12px 18px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: 'JetBrains Mono', monospace;
    }

    .terminal-dots {
        display: flex;
        gap: 8px;
    }

    .terminal-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
    }

    .dot-red { background: #ef4444; }
    .dot-yellow { background: #f59e0b; }
    .dot-green { background: #22c55e; }

    .terminal-title-text {
        font-size: 0.78rem;
        color: var(--text-muted);
        font-weight: 700;
        text-transform: uppercase;
    }

    .terminal-iframe {
        width: 100%;
        height: 580px;
        border: none;
        display: block;
        background: #05070c;
    }

    .package-suggestion-box {
        margin-top: 20px;
        padding: 16px 22px;
        background: var(--card-bg);
        border: 1px dashed var(--border);
        border-radius: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.82rem;
        color: var(--text-muted);
    }

    .package-suggestion-link {
        color: var(--accent-primary);
        font-weight: 700;
        text-decoration: none;
        padding: 6px 14px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--accent-primary) 10%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent-primary) 25%, transparent);
        transition: all 0.2s ease;
    }

    .package-suggestion-link:hover {
        background: var(--accent-primary);
        color: #ffffff;
    }
</style>

<div class="terminal-page-container">
    <div class="terminal-header">
        <span class="badge-tag">// SANDBOX ENVIRONMENT</span>
        <h1 class="terminal-title">Linux Terminal Sandbox</h1>
        <div class="terminal-subtitle">// BEZPIECZNE ŚRODOWISKO ZDALNE HOSTOWANE NA ORACLE CLOUD VPS</div>
    </div>
    <div class="iframe-wrapper">
        <div class="iframe-top-bar">
            <div class="terminal-dots">
                <div class="terminal-dot dot-red"></div>
                <div class="terminal-dot dot-yellow"></div>
                <div class="terminal-dot dot-green"></div>
            </div>
            <div class="terminal-title-text">visitor@oracle-vps: ~ (bash)</div>
            <a href="https://terminal.devlabstudy.ovh" target="_blank" style="font-size: 0.75rem; color: var(--accent-primary); text-decoration: none; font-weight: 700;">PEŁNY EKRAN ↗</a>
        </div>
        <!-- Osadzenie prawdziwego terminala przez bezpieczny tunel Cloudflare -->
        <iframe src="https://terminal.devlabstudy.ovh" class="terminal-iframe" title="Linux Terminal Sandbox"></iframe>
    </div>
    <div class="package-suggestion-box">
        <span>// Brakuje Ci jakiegoś narzędzia CLI lub masz pomysł na zainstalowanie nowego pakietu?</span>
        <a href="/kontakt" class="package-suggestion-link">Zaproponuj pakiet --&gt;</a>
    </div>
</div>