---
layout: default
title: Linux
permalink: /linux.md
description: "Dokumentacja Linux i komendy dla administratorów."
---

<style>
    :root {
        --tm-mx: 50%;
        --tm-my: 30%;
        --tm-glow: color-mix(in srgb, var(--accent-primary) 24%, transparent);
        --tm-glow-sec: color-mix(in srgb, var(--accent-secondary) 20%, transparent);
        --tm-well: color-mix(in srgb, var(--bg-body) 80%, var(--card-bg));
    }

    @keyframes tmGridPan {
        0% { background-position: 0 0, 0 0; }
        100% { background-position: 44px 44px, 44px 44px; }
    }

    @keyframes tmPulse {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0.2; }
    }

    @keyframes tmCardIn {
        0% { opacity: 0; transform: translateY(18px) scale(0.985); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    .terminal-page-container {
        max-width: 1360px;
        margin: 24px auto 56px auto;
        padding: 0 20px;
        box-sizing: border-box;
        width: 100%;
    }

    /* NAGŁÓWEK SANDBOXA */
    .terminal-header {
        position: relative;
        overflow: hidden;
        background:
            radial-gradient(540px circle at var(--tm-mx) var(--tm-my), var(--tm-glow), transparent 62%),
            linear-gradient(155deg, color-mix(in srgb, var(--card-bg) 88%, var(--accent-primary) 12%), var(--card-bg));
        border: 1px solid color-mix(in srgb, var(--accent-primary) 28%, var(--border));
        border-left: 5px solid var(--accent-primary);
        border-radius: 22px;
        padding: 32px 36px;
        margin-bottom: 24px;
        box-shadow: var(--card-shadow);
        animation: tmCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

        .terminal-header::before {
            content: "";
            position: absolute;
            inset: 0;
            background-image:
                linear-gradient(to right, color-mix(in srgb, var(--accent-primary) 7%, transparent) 1px, transparent 1px),
                linear-gradient(to bottom, color-mix(in srgb, var(--accent-secondary) 7%, transparent) 1px, transparent 1px);
            background-size: 44px 44px;
            mask-image: radial-gradient(ellipse 85% 85% at 75% 40%, #000 10%, transparent 80%);
            -webkit-mask-image: radial-gradient(ellipse 85% 85% at 75% 40%, #000 10%, transparent 80%);
            animation: tmGridPan 18s linear infinite;
            pointer-events: none;
        }

    .terminal-header-inner {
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
        letter-spacing: 1.5px;
        font-weight: 800;
        background: color-mix(in srgb, var(--accent-primary) 11%, transparent);
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--accent-primary) 30%, transparent);
    }

    .tm-dot {
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background: var(--accent-secondary);
        transform: rotate(45deg);
        animation: tmPulse 2s infinite ease-in-out;
    }

    .terminal-title {
        font-family: 'JetBrains Mono', monospace;
        font-size: clamp(1.9rem, 4.4vw, 2.95rem);
        font-weight: 900;
        color: var(--text-main);
        margin: 14px 0 8px 0;
        letter-spacing: -1.3px;
        line-height: 1.08;
    }

        .terminal-title span {
            background: linear-gradient(125deg, var(--accent-primary), var(--accent-secondary));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

    .terminal-subtitle {
        color: var(--text-muted);
        font-size: 0.82rem;
        font-family: 'JetBrains Mono', monospace;
        letter-spacing: 0.4px;
    }

    /* OKNO TERMINALA */
    .iframe-wrapper {
        position: relative;
        overflow: hidden;
        background: var(--card-bg);
        border: 1px solid color-mix(in srgb, var(--accent-primary) 26%, var(--border));
        border-radius: 20px;
        box-shadow: var(--card-shadow);
        animation: tmCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        animation-delay: 80ms;
    }

    .iframe-top-bar {
        background: var(--tm-well);
        border-bottom: 1px solid var(--border);
        padding: 12px 18px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        font-family: 'JetBrains Mono', monospace;
    }

    .terminal-dots {
        display: flex;
        gap: 8px;
        align-items: center;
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
        color: var(--text-main);
        font-weight: 800;
    }

    .tm-bar-controls {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
    }

    .tm-height-btn {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.68rem;
        font-weight: 800;
        text-transform: uppercase;
        padding: 5px 10px;
        border-radius: 8px;
        border: 1px solid var(--border-strong);
        background: var(--card-bg);
        color: var(--text-muted);
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.22, 1.35, 0.36, 1);
    }

        .tm-height-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
            transform: translateY(-1px);
        }

        .tm-height-btn.is-active {
            background: color-mix(in srgb, var(--accent-primary) 14%, transparent);
            border-color: var(--accent-primary);
            color: var(--accent-primary);
        }

    .tm-fullscreen-link {
        font-size: 0.72rem;
        color: #ffffff;
        background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
        text-decoration: none;
        font-weight: 800;
        padding: 6px 12px;
        border-radius: 8px;
        transition: transform 0.2s cubic-bezier(0.22, 1.35, 0.36, 1), box-shadow 0.2s ease;
    }

        .tm-fullscreen-link:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 18px -8px var(--tm-glow);
        }

    .terminal-iframe {
        width: 100%;
        height: 580px;
        border: none;
        display: block;
        background: #05070c;
        transition: height 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

        .terminal-iframe.h-compact { height: 420px; }
        .terminal-iframe.h-standard { height: 580px; }
        .terminal-iframe.h-tall { height: 760px; }

    /* BANER SUGESTII PAKIETÓW */
    .package-suggestion-box {
        position: relative;
        overflow: hidden;
        margin-top: 20px;
        padding: 18px 22px;
        background:
            radial-gradient(380px circle at var(--tm-mx) var(--tm-my), var(--tm-glow-sec), transparent 70%),
            var(--card-bg);
        border: 1px solid var(--border);
        border-left: 4px solid var(--accent-secondary);
        border-radius: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 14px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.82rem;
        color: var(--text-muted);
        box-shadow: var(--card-shadow);
        transition: border-color 0.22s ease, transform 0.22s ease;
        animation: tmCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        animation-delay: 150ms;
    }

        .package-suggestion-box:hover {
            border-color: var(--accent-secondary);
            transform: translateY(-2px);
        }

        .package-suggestion-box > * {
            position: relative;
            z-index: 2;
        }

    .package-suggestion-link {
        color: var(--accent-primary);
        font-weight: 800;
        text-decoration: none;
        padding: 8px 16px;
        border-radius: 9px;
        background: color-mix(in srgb, var(--accent-primary) 11%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent-primary) 28%, transparent);
        transition: all 0.22s cubic-bezier(0.22, 1.35, 0.36, 1);
    }

        .package-suggestion-link:hover {
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            border-color: transparent;
            color: #ffffff;
            transform: translateX(3px);
            box-shadow: 0 8px 18px -8px var(--tm-glow);
        }

    @media (max-width: 768px) {
        .terminal-page-container {
            margin: 14px auto 36px auto;
            padding: 0 12px;
        }

        .terminal-header {
            padding: 24px 20px;
            border-radius: 18px;
        }

        .terminal-iframe {
            height: 460px;
        }
    }
</style>

<div class="terminal-page-container">
    <div class="terminal-header" id="tmHeader">
        <div class="terminal-header-inner">
            <span class="badge-tag"><span class="tm-dot"></span> // SANDBOX ENVIRONMENT</span>
            <h1 class="terminal-title">Linux Terminal <span>Sandbox</span></h1>
            <div class="terminal-subtitle">// BEZPIECZNE ŚRODOWISKO ZDALNE HOSTOWANE NA ORACLE CLOUD VPS</div>
        </div>
    </div>
    <div class="iframe-wrapper" id="tmWrapper">
        <div class="iframe-top-bar">
            <div class="terminal-dots">
                <div class="terminal-dot dot-red"></div>
                <div class="terminal-dot dot-yellow"></div>
                <div class="terminal-dot dot-green"></div>
            </div>
            <div class="terminal-title-text notranslate" translate="no">visitor@oracle-vps: ~ (bash)</div>
            <div class="tm-bar-controls">
                <button type="button" class="tm-height-btn" data-h="h-compact">420px</button>
                <button type="button" class="tm-height-btn is-active" data-h="h-standard">580px</button>
                <button type="button" class="tm-height-btn" data-h="h-tall">760px</button>
                <a href="https://terminal.devlabstudy.ovh" target="_blank" rel="noopener noreferrer" class="tm-fullscreen-link">PEŁNY EKRAN ↗</a>
            </div>
        </div>
        <!-- Osadzenie prawdziwego terminala przez bezpieczny tunel Cloudflare -->
        <iframe src="https://terminal.devlabstudy.ovh" id="tmFrame" class="terminal-iframe h-standard" title="Linux Terminal Sandbox"></iframe>
    </div>
    <div class="package-suggestion-box" id="tmSuggest">
        <span>// Brakuje Ci jakiegoś narzędzia CLI lub masz pomysł na zainstalowanie nowego pakietu?</span>
        <a href="/kontakt" class="package-suggestion-link">Zaproponuj pakiet --&gt;</a>
    </div>
</div>

<script>
    (function () {
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var header = document.getElementById('tmHeader');
        var suggest = document.getElementById('tmSuggest');
        var frame = document.getElementById('tmFrame');
        var heightBtns = [].slice.call(document.querySelectorAll('.tm-height-btn'));

        [header, suggest].forEach(function (el) {
            if (!el || reduced) return;
            el.addEventListener('pointermove', function (e) {
                var r = el.getBoundingClientRect();
                el.style.setProperty('--tm-mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
                el.style.setProperty('--tm-my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
            }, { passive: true });
        });

        if (frame && heightBtns.length) {
            heightBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var cls = btn.getAttribute('data-h');
                    frame.classList.remove('h-compact', 'h-standard', 'h-tall');
                    frame.classList.add(cls);
                    heightBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
                });
            });
        }
    })();
</script>