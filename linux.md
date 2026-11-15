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
        background: var(--card-bg);
        border: 1px solid var(--border);
        border-radius: 12px;
        box-shadow: var(--card-shadow);
        overflow: hidden;
        margin-top: 20px;
        backdrop-filter: blur(10px);
    }

    .terminal-top-bar {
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

    .terminal-header-area {
        max-width: 1200px;
        margin: 0 auto 30px auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .terminal-header-area .badge-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.75rem;
        color: var(--accent-primary);
        text-transform: uppercase;
        letter-spacing: 2px;
        font-weight: 700;
    }

    .terminal-header-area h1 {
        font-size: clamp(2rem, 3.5vw, 3rem);
        font-weight: 900;
        color: var(--text-main);
        margin: 0;
        font-family: 'Inter', sans-serif;
        letter-spacing: -1px;
    }

    .terminal-header-area .subtitle {
        color: var(--text-muted);
        font-size: 0.85rem;
        font-family: 'JetBrains Mono', monospace;
        letter-spacing: 0.5px;
    }
</style>

<div class="terminal-header-area">
    <span class="badge-tag">// SANDBOX ENVIRONMENT</span>
    <h1>Linux Terminal Sandbox</h1>
    <div class="subtitle">// BEZPIECZNE ŚRODOWISKO TESTOWE POWŁOKI LINUKSA</div>
</div>

<div class="terminal-desc">
    Interaktywna piaskownica systemowa DevLabStudy. Obsługuje historię komend (strzałki ▲/▼), autouzupełnianie (TAB), nawigację po katalogach oraz podstawowe pliki systemowe. 
    Wszystkie operacje niszczące są automatycznie blokowane. Wpisz <code>help</code>, aby zobaczyć listę dostępnych komend.
</div>

<div class="terminal-wrapper">
    <div class="terminal-top-bar">
        <div class="terminal-dots">
            <div class="terminal-dot dot-red"></div>
            <div class="terminal-dot dot-yellow"></div>
            <div class="terminal-dot dot-green"></div>
        </div>
        <div class="terminal-title-text" id="terminalTitleBar">devlab@sandbox:~$ (bash)</div>
        <div style="width: 44px;"></div>
    </div>
    
    <div class="terminal-body" id="terminalBody" onclick="document.getElementById('terminalInput').focus();">
        <div class="terminal-output-line system">DevLabStudy Secure Linux Sandbox v2.8 (x86_64-pc-linux-gnu)</div>
        <div class="terminal-output-line">Type 'help' for available commands, 'homelab' for infrastructure status, or 'specs' for hardware info.</div>
        <br>
        <div id="terminalHistory"></div>
        
        <div class="terminal-input-line">
            <span class="terminal-prompt" id="promptLabel">devlab@homelab:~$</span>
            <input type="text" id="terminalInput" class="terminal-input" autofocus autocomplete="off" spellcheck="false">
        </div>
    </div>
</div>

<script>
    const terminalBody = document.getElementById('terminalBody');
    const terminalHistory = document.getElementById('terminalHistory');
    const terminalInput = document.getElementById('terminalInput');
    const promptLabel = document.getElementById('promptLabel');
    const terminalTitleBar = document.getElementById('terminalTitleBar');

    let currentDir = '/home/devlab';
    let commandHistory = [];
    let historyIndex = -1;

    const availableCommands = ['help', 'ls', 'pwd', 'cd', 'cat', 'uname', 'homelab', 'specs', 'sponsors', 'matrix', 'clear', 'whoami', 'ping', 'date', 'echo', 'history'];

    const fileSystem = {
        '/home/devlab': {
            type: 'dir',
            files: {
                'readme.txt': 'Witaj w systemie DevLabStudy! Piaskownica zabezpieczona przed poleceniami destruktorami.',
                'homelab.config': 'CLUSTER=Proxmox_VE\nNODES=3\nNETWORK=LAN_VLAN\nROUTER=MikroTik_CCR',
                'projects': {
                    type: 'dir',
                    files: {
                        'diskscript.py': '# DiskScript utility for file and disk management\nprint("Running DiskScript v1.0")',
                        'pulse-lang': { type: 'dir', files: {'main.rs': '// Pulse Lang interpreter written in Rust'} },
                        'orbit-dashboard': { type: 'dir', files: {'config.json': '{"port": 8080, "theme": "dark-cyber"}'} }
                    }
                }
            }
        },
        '/etc': {
            type: 'dir',
            files: {
                'proxmox.conf': 'pve-cluster: active\nceph-storage: online\nvm-instances: 14 running',
                'network-vlan.conf': 'vlan 10: Management\nvlan 20: Servers\nvlan 30: Guest Wi-Fi (Homelab_5G)',
                'resolv.conf': 'nameserver 1.1.1.1\nnameserver 8.8.8.8'
            }
        }
    };

    const blockedCommands = ['rm', 'sudo', 'su', 'mkfs', 'dd', 'shutdown', 'reboot', 'halt', 'poweroff', 'fdisk', 'iptables', 'chown', 'chmod', 'apt', 'yum', 'pacman'];

    function getDirByPath(path) {
        if (path === '/') return fileSystem['/home/devlab'];
        if (path === '/etc') return fileSystem['/etc'];
        if (path === '/home/devlab') return fileSystem['/home/devlab'];
        if (path === '/home/devlab/projects') return fileSystem['/home/devlab'].files['projects'];
        return null;
    }

    function printOutput(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-output-line ${className}`;
        line.textContent = text;
        terminalHistory.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function updatePrompt() {
        let shortDir = currentDir;
        if (currentDir === '/home/devlab') shortDir = '~';
        else if (currentDir === '/home/devlab/projects') shortDir = '~/projects';
        
        promptLabel.textContent = `devlab@homelab:${shortDir}$`;
        terminalTitleBar.textContent = `devlab@sandbox:${shortDir} (bash)`;
    }

    function executeCommand(cmdStr) {
        const trimmed = cmdStr.trim();
        if (!trimmed) return;

        commandHistory.push(trimmed);
        historyIndex = commandHistory.length;

        const echoLine = document.createElement('div');
        echoLine.className = 'terminal-output-line';
        echoLine.innerHTML = `<span class="terminal-prompt">${promptLabel.textContent}</span> ${escapeHtml(trimmed)}`;
        terminalHistory.appendChild(echoLine);

        const parts = trimmed.split(' ').filter(p => p.length > 0);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (blockedCommands.includes(cmd)) {
            printOutput(`bash: ${cmd}: Command blocked by DevLabStudy Sandbox Security Policy [Permission Denied]`, 'error');
            return;
        }

        switch(cmd) {
            case 'help':
                printOutput('Dostępne komendy w piaskownicy systemowej:');
                printOutput('  help         - wyświetla tę pomoc');
                printOutput('  ls           - wypisuje pliki i katalogi w obecnym katalogu');
                printOutput('  pwd          - pokazuje ścieżkę obecnego katalogu roboczego');
                printOutput('  cd <dir>     - zmienia katalog roboczy');
                printOutput('  cat <file>   - wyświetla zawartość pliku tekstowego');
                printOutput('  echo <text>  - wypisuje tekst na ekranie');
                printOutput('  history      - wyświetla historię wpisanych komend');
                printOutput('  specs        - specyfikacja sprzętowa głównej stacji roboczej');
                printOutput('  homelab      - status infrastruktury sieciowej i serwerowej');
                printOutput('  sponsors     - lista partnerów technicznych i sprzętu RACK');
                printOutput('  matrix       - wyświetla status protokołów systemowych');
                printOutput('  ping <host>  - symuluje test łączności sieciowej');
                printOutput('  date         - wyświetla aktualną datę i czas systemowy');
                printOutput('  whoami       - wyświetla aktualnego użytkownika sesji');
                printOutput('  clear        - czyści ekran terminala');
                break;

            case 'whoami':
                printOutput('devlab (restricted sandbox user)');
                break;

            case 'date':
                printOutput(new Date().toUTCString());
                break;

            case 'uname':
                if (args.includes('-a') || args.includes('-r')) {
                    printOutput('Linux devlab-homelab 6.8.4-pve #1 SMP PREEMPT_DYNAMIC Proxmox VE x86_64 GNU/Linux');
                } else {
                    printOutput('Linux');
                }
                break;

            case 'pwd':
                printOutput(currentDir);
                break;

            case 'echo':
                printOutput(args.join(' '));
                break;

            case 'history':
                commandHistory.forEach((h, idx) => {
                    printOutput(`  ${idx + 1}  ${h}`);
                });
                break;

            case 'ls':
                const currentObj = getDirByPath(currentDir);
                if (currentObj && currentObj.files) {
                    let items = Object.keys(currentObj.files).map(name => {
                        return currentObj.files[name].type === 'dir' ? name + '/' : name;
                    });
                    printOutput(items.join('    '));
                }
                break;

            case 'cd':
                let target = args[0];
                if (!target || target === '~' || target === '/home/devlab') {
                    currentDir = '/home/devlab';
                } else if (target === '..') {
                    if (currentDir === '/home/devlab/projects') currentDir = '/home/devlab';
                    else if (currentDir === '/etc') currentDir = '/home/devlab';
                } else if (target === 'projects' && currentDir === '/home/devlab') {
                    currentDir = '/home/devlab/projects';
                } else if (target === '/etc' || target === 'etc') {
                    currentDir = '/etc';
                } else if (target === '/home/devlab') {
                    currentDir = '/home/devlab';
                } else {
                    printOutput(`cd: ${target}: No such file or directory`, 'error');
                }
                updatePrompt();
                break;

            case 'cat':
                if (!args[0]) {
                    printOutput('cat: missing file operand', 'error');
                    break;
                }
                const activeDir = getDirByPath(currentDir);
                if (activeDir && activeDir.files && activeDir.files[args[0]]) {
                    const file = activeDir.files[args[0]];
                    if (typeof file === 'string') {
                        printOutput(file);
                    } else {
                        printOutput(`cat: ${args[0]}: Is a directory`, 'error');
                    }
                } else {
                    printOutput(`cat: ${args[0]}: No such file or directory`, 'error');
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

            case 'ping':
                let host = args[0] || '127.0.0.1';
                printOutput(`PING ${host} (${host}) 56(84) bytes of data.`);
                printOutput(`64 bytes from ${host}: icmp_seq=1 ttl=64 time=0.031 ms`);
                printOutput(`64 bytes from ${host}: icmp_seq=2 ttl=64 time=0.025 ms`);
                break;

            case 'clear':
                terminalHistory.innerHTML = '';
                break;

            default:
                printOutput(`bash: ${cmd}: command not found. Type 'help' for available commands.`, 'error');
                break;
        }
    }

    function escapeHtml(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    terminalInput.addEventListener('keydown', (e) => {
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
        terminalInput.focus();
    });

    updatePrompt();
</script>