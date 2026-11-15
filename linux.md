---
layout: default
title: "Linux Sandbox Terminal"
---

<style>
    .dashboard {
        max-width: 1400px !important;
        padding: 40px 20px !important;
    }

    .terminal-wrapper {
        background: var(--card-bg, #0c101a);
        border: 1px solid var(--border, rgba(37, 99, 235, 0.2));
        border-radius: 12px;
        box-shadow: var(--card-shadow, 0 4px 20px -2px rgba(15, 23, 42, 0.08));
        overflow: hidden;
        margin-top: 20px;
        backdrop-filter: blur(10px);
    }

    .terminal-top-bar {
        background: var(--bg-body, #f8fafc);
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
        letter-spacing: 0.5px;
    }

    .terminal-body {
        padding: 24px;
        height: 480px;
        overflow-y: auto;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem;
        line-height: 1.6;
        color: var(--text-main);
        display: flex;
        flex-direction: column;
        gap: 8px;
        scroll-behavior: smooth;
    }

    .terminal-output-line {
        white-space: pre-wrap;
        word-break: break-all;
    }

    .terminal-output-line.error {
        color: #ef4444;
    }

    .terminal-output-line.success {
        color: #22c55e;
    }

    .terminal-output-line.system {
        color: var(--accent-primary);
        font-weight: 700;
    }

    .terminal-input-line {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .terminal-prompt {
        color: var(--accent-primary);
        font-weight: 700;
        white-space: nowrap;
    }

    .terminal-input {
        background: transparent;
        border: none;
        outline: none;
        color: var(--text-main);
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem;
        flex: 1;
        caret-color: var(--accent-primary);
    }

    .terminal-desc {
        margin-bottom: 25px;
        color: var(--text-muted);
        font-family: 'Inter', sans-serif;
        font-size: 0.92rem;
        line-height: 1.6;
    }
</style>

<div class="blog-header">
    <span class="badge-tag">// SANDBOX ENVIRONMENT</span>
    <h1 class="blog-title">Linux Terminal Sandbox</h1>
    <div class="blog-subtitle">// BEZPIECZNE ŚRODOWISKO TESTOWE POWŁOKI LINUKSA</div>
</div>

<div class="terminal-desc">
    Interaktywna piaskownica systemowa DevLabStudy. Obsługuje historię komend (strzałki ▲/▼), autouzupełnianie (TAB) oraz ukryte polecenia (np. <code>sl</code> dla jadącego pociągu czy <code>matrix</code>). 
    Wszystkie operacje niszczące są automatycznie blokowane. Wpisz <code>help</code>, aby zobaczyć listę komend.
</div>

<div class="terminal-wrapper">
    <div class="terminal-top-bar">
        <div class="terminal-dots">
            <div class="terminal-dot dot-red"></div>
            <div class="terminal-dot dot-yellow"></div>
            <div class="terminal-dot dot-green"></div>
        </div>
        <div class="terminal-title-text">devlab@sandbox:~ (bash)</div>
        <div style="width: 44px;"></div>
    </div>
    
    <div class="terminal-body" id="terminalBody" onclick="document.getElementById('terminalInput').focus();">
        <div class="terminal-output-line system">DevLabStudy Secure Linux Sandbox v2.8 (x86_64-pc-linux-gnu)</div>
        <div class="terminal-output-line">Type 'help' for commands, 'sl' for an animated steam locomotive, or 'specs' for hardware info.</div>
        <br>
        <div id="terminalHistory"></div>
        
        <div class="terminal-input-line">
            <span class="terminal-prompt">devlab@homelab:~$</span>
            <input type="text" id="terminalInput" class="terminal-input" autofocus autocomplete="off" spellcheck="false">
        </div>
    </div>
</div>

<script>
    const terminalBody = document.getElementById('terminalBody');
    const terminalHistory = document.getElementById('terminalHistory');
    const terminalInput = document.getElementById('terminalInput');

    let currentDir = '/home/devlab';
    let commandHistory = [];
    let historyIndex = -1;
    let isAnimating = false;

    const availableCommands = ['help', 'ls', 'pwd', 'cd', 'cat', 'uname', 'homelab', 'specs', 'sponsors', 'matrix', 'sl', 'clear', 'whoami', 'ping', 'date'];

    const fileContents = {
        'readme.txt': 'Witaj w systemie DevLabStudy! Piaskownica zabezpieczona przed poleceniami destruktorami.',
        'homelab.config': 'CLUSTER=Proxmox_VE\nNODES=3\nNETWORK=LAN_VLAN\nROUTER=MikroTik_CCR',
        'proxmox.conf': 'pve-cluster: active\nceph-storage: online\nvm-instances: 14 running',
        'network-vlan.conf': 'vlan 10: Management\nvlan 20: Servers\nvlan 30: Guest Wi-Fi (Homelab_5G)'
    };

    const blockedCommands = ['rm', 'sudo', 'su', 'mkfs', 'dd', 'shutdown', 'reboot', 'halt', 'poweroff', 'fdisk', 'iptables', 'chown', 'chmod'];

    function printOutput(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-output-line ${className}`;
        line.textContent = text;
        terminalHistory.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function executeCommand(cmdStr) {
        if (isAnimating) return;
        const trimmed = cmdStr.trim();
        if (!trimmed) return;

        commandHistory.push(trimmed);
        historyIndex = commandHistory.length;

        const echoLine = document.createElement('div');
        echoLine.className = 'terminal-output-line';
        echoLine.innerHTML = `<span class="terminal-prompt">devlab@homelab:${currentDir}$</span> ${escapeHtml(trimmed)}`;
        terminalHistory.appendChild(echoLine);

        const parts = trimmed.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (blockedCommands.includes(cmd)) {
            printOutput(`bash: ${cmd}: Command blocked by DevLabStudy Sandbox Security Policy [Permission Denied]`, 'error');
            return;
        }

        switch(cmd) {
            case 'help':
                printOutput('Dostępne komendy w piaskownicy:');
                printOutput('  help         - wyświetla tę pomoc');
                printOutput('  ls           - wypisuje pliki i katalogi');
                printOutput('  pwd          - pokazuje obecną ścieżkę');
                printOutput('  cd <dir>     - zmienia katalog');
                printOutput('  cat <file>   - wyświetla zawartość pliku');
                printOutput('  specs        - specyfikacja sprzętowa stacji roboczej');
                printOutput('  homelab      - status infrastruktury Proxmox/VLAN');
                printOutput('  sponsors     - lista partnerów i sprzętu w szafach RACK');
                printOutput('  sl           - Steam Locomotive (animowany pociąg ASCII)');
                printOutput('  matrix       - efekt deszczu cyfr Matrix');
                printOutput('  clear        - czyści ekran terminala');
                printOutput('  whoami       - wyświetla aktualnego użytkownika');
                break;

            case 'whoami':
                printOutput('devlab-guest (restricted sandbox user)');
                break;

            case 'date':
                printOutput(new Date().toUTCString());
                break;

            case 'uname':
                if (args.includes('-a') || args.includes('-r')) {
                    printOutput('Linux devlab-homelab 6.8.4-pve #1 SMP PREEMPT_DYNAMIC Proxmox VE (2026) x86_64 GNU/Linux');
                } else {
                    printOutput('Linux');
                }
                break;

            case 'pwd':
                printOutput(currentDir);
                break;

            case 'ls':
                let filesToShow = [];
                if (currentDir === '/home/devlab') filesToShow = ['readme.txt', 'homelab.config', 'projects/'];
                else if (currentDir === '/home/devlab/projects') filesToShow = ['diskscript.py', 'pulse-lang/', 'orbit-dashboard/'];
                else if (currentDir === '/etc') filesToShow = ['proxmox.conf', 'network-vlan.conf', 'resolv.conf'];
                
                printOutput(filesToShow.join('    '));
                break;

            case 'cd':
                if (!args[0] || args[0] === '~' || args[0] === '/home/devlab') {
                    currentDir = '/home/devlab';
                } else if (args[0] === 'projects' && currentDir === '/home/devlab') {
                    currentDir = '/home/devlab/projects';
                } else if (args[0] === '..' && currentDir === '/home/devlab/projects') {
                    currentDir = '/home/devlab';
                } else if (args[0] === '/etc') {
                    currentDir = '/etc';
                } else {
                    printOutput(`cd: ${args[0]}: No such file or directory`, 'error');
                }
                break;

            case 'cat':
                if (!args[0]) {
                    printOutput('cat: missing file operand', 'error');
                } else if (fileContents[args[0]]) {
                    printOutput(fileContents[args[0]]);
                } else {
                    printOutput(`cat: ${args[0]}: No such file or permission denied`, 'error');
                }
                break;

            case 'homelab':
                printOutput('--- DEVLABSTUDY INFRASTRUCTURE STATUS ---');
                printOutput(' Node 1 (Proxmox VE RACK): ONLINE [Intel NUC / 32GB RAM]');
                printOutput(' Node 2 (Fujitsu Futro S520): ONLINE [Edge / RACK 10"]');
                printOutput(' Network: Cisco & MikroTik Managed Switches (VLAN 10/20/30)');
                printOutput(' Storage: Lanberg 19" Rack & NVMe Pool');
                break;

            case 'specs':
                printOutput('--- MAIN WORKSTATION SPECS ---');
                printOutput(' CPU: AMD Ryzen 5 3600 @ 4.0 GHz (All-core OC)');
                printOutput(' GPU: AMD Radeon RX 7600 8GB');
                printOutput(' RAM: 16 GB DDR4 3000 MHz Single-Channel');
                printOutput(' OS: Arch Linux / Proxmox Virtualization');
                break;

            case 'sponsors':
                printOutput('--- PARTNERS & SPONSORS ---');
                printOutput(' Lanberg (Impakt): Szafy RACK 10"/19", panele krosowe, switche PoE');
                printOutput(' Fygo OS: Systemy ZFS / NAS');
                printOutput(' x-kom: Partner techniczny i afiliacja Salesmaster');
                break;

            case 'matrix':
                printOutput('01010011 01111001 01110011 01110100 01100101 01101101 00100000 01001111 01001011');
                printOutput('Initializing Neural Bridge & DevLab Core Protocols...');
                break;

            case 'sl':
                runSteamLocomotive();
                break;

            case 'clear':
                terminalHistory.innerHTML = '';
                break;

            case 'ping':
                printOutput('PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.');
                printOutput('64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.031 ms');
                printOutput('64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.025 ms');
                break;

            default:
                printOutput(`bash: ${cmd}: command not found. Type 'help' for available commands.`, 'error');
                break;
        }
    }

    function runSteamLocomotive() {
        isAnimating = true;
        terminalInput.disabled = true;

        const trainArt = [
            "      o O o o o o o o o o o o o o o o o o o o o o o o o o o o o o o o o o o",
            "      ____________________________________________________________________",
            "      _|__[o]_________________________________________________________[o]__|",
            "     /  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | \\",
            "    ===oo==oo==oo====================================================oo==oo====",
            "    \\_\\___/___/______________________________________________________\\___/___/_/"
        ];

        const container = document.createElement('div');
        container.className = 'terminal-output-line';
        container.style.whiteSpace = 'pre';
        terminalHistory.appendChild(container);

        let position = 50; // Zaczyna z prawej strony i jedzie w lewo
        const interval = setInterval(() => {
            position -= 2;
            let renderedFrame = "";
            
            trainArt.forEach(line => {
                let padding = position > 0 ? " ".repeat(position) : "";
                let visiblePart = position < 0 ? line.slice(-position) : line;
                renderedFrame += padding + visiblePart + "\n";
            });

            container.textContent = renderedFrame;
            terminalBody.scrollTop = terminalBody.scrollHeight;

            if (position < -75) {
                clearInterval(interval);
                container.remove();
                isAnimating = false;
                terminalInput.disabled = false;
                terminalInput.focus();
            }
        }, 50);
    }

    function escapeHtml(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    terminalInput.addEventListener('keydown', (e) => {
        if (isAnimating) return;
        if (e.key === 'Enter') {
            executeCommand(terminalInput.value);
            terminalInput.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0 && historyIndex > 0) {
                historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                terminalInput.value = '';
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const val = terminalInput.value.trim();
            if (val) {
                const match = availableCommands.find(c => c.startsWith(val));
                if (match) {
                    terminalInput.value = match;
                }
            }
        }
    });

    document.addEventListener('click', () => {
        if (!isAnimating) terminalInput.focus();
    });
</script>