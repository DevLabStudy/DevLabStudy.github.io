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
    W pełni funkcjonalna piaskownica powłoki Bash systemu Linux. Obsługuje realne komendy systemowe (<code>ls</code>, <code>cd</code>, <code>cat</code>, <code>grep</code>, <code>ping</code>, <code>ps</code>, <code>kill</code>, <code>mkdir</code>, <code>touch</code>), historię (▲/▼) oraz autouzupełnianie (TAB). Wpisz <code>help</code>, aby zobaczyć dostępne polecenia.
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
        <div class="terminal-output-line system">GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)</div>
        <div class="terminal-output-line">Type 'help' to view available system commands.</div>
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
    let activeInterval = null; // Dla działającego pingu

    const availableCommands = ['help', 'ls', 'pwd', 'cd', 'cat', 'touch', 'mkdir', 'rm', 'grep', 'ps', 'kill', 'uname', 'whoami', 'ping', 'date', 'echo', 'history', 'clear', 'export', 'env'];

    // Realistyczny system plików w pamięci
    let fileSystem = {
        '/home/devlab': {
            type: 'dir',
            files: {
                'readme.txt': 'Witaj w systemie Linux Sandbox.\nMożesz tworzyć pliki, czytać je oraz zarządzać katalogami.',
                'sysinfo.log': 'BOOT: OK\nKERNEL: 6.8.4-pve\nSERVICES: sshd, nginx, docker running',
                'projects': {
                    type: 'dir',
                    files: {
                        'script.sh': '#!/bin/bash\necho "Running automation script..."\nexit 0'
                    }
                }
            }
        },
        '/etc': {
            type: 'dir',
            files: {
                'resolv.conf': 'nameserver 1.1.1.1\nnameserver 8.8.8.8',
                'hostname': 'devlab-homelab',
                'passwd': 'root:x:0:0:root:/root:/bin/bash\ndevlab:x:1000:1000:DevLab User:/home/devlab:/bin/bash'
            }
        },
        '/var/log': {
            type: 'dir',
            files: {
                'syslog': 'Nov 15 19:00:01 devlab-homelab systemd[1]: Started Session 4 of user devlab.\nNov 15 19:05:22 devlab-homelab kernel: [0.000000] Linux version 6.8.4-pve',
                'auth.log': 'Nov 15 18:45:10 devlab-homelab sshd[412]: Accepted publickey for devlab from 192.168.1.50'
            }
        }
    };

    let activeProcesses = [
        { pid: 1, user: 'root', cpu: '0.0', mem: '0.4', command: '/sbin/init' },
        { pid: 412, user: 'root', cpu: '0.1', mem: '0.8', command: 'sshd: /usr/sbin/sshd -D' },
        { pid: 1024, user: 'devlab', cpu: '0.5', mem: '1.2', command: 'node /opt/dashboard/server.js' },
        { pid: 2048, user: 'devlab', cpu: '0.0', mem: '0.5', command: 'bash' }
    ];

    function resolvePath(path) {
        if (!path) return currentDir;
        let target = path;
        let resolved = target.startsWith('/') ? '' : currentDir;
        
        let parts = target.split('/').filter(p => p.length > 0 && p !== '.');
        let stack = resolved.split('/').filter(p => p.length > 0);
        
        for (let p of parts) {
            if (p === '..') {
                stack.pop();
            } else {
                stack.push(p);
            }
        }
        return '/' + stack.join('/');
    }

    function getDirObj(path) {
        let cleanPath = resolvePath(path);
        if (cleanPath === '') cleanPath = '/';
        
        if (cleanPath === '/home/devlab') return fileSystem['/home/devlab'];
        if (cleanPath === '/home/devlab/projects') return fileSystem['/home/devlab'].files['projects'];
        if (cleanPath === '/etc') return fileSystem['/etc'];
        if (cleanPath === '/var/log') return fileSystem['/var/log'];
        if (cleanPath === '/var') return { type: 'dir', files: {'log': fileSystem['/var/log']} };
        if (cleanPath === '/') return { type: 'dir', files: {'home': {type:'dir', files:{'devlab': fileSystem['/home/devlab']}}, 'etc': fileSystem['/etc'], 'var': {type:'dir', files:{'log': fileSystem['/var/log']}}} };
        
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
        else if (currentDir.startsWith('/home/devlab/')) shortDir = '~' + currentDir.replace('/home/devlab', '');
        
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

        // Obsługa przekierowań (np. echo "tekst" > plik lub >> plik)
        let parts = trimmed.split('>');
        let mainPart = parts[0].trim();
        let redirectFile = parts.length > 1 ? parts[1].trim() : null;
        let appendMode = parts.length > 2 || (parts.length === 2 && cmdStr.includes('>>'));

        let cmdTokens = mainPart.split(' ').filter(p => p.length > 0);
        let cmd = cmdTokens[0] ? cmdTokens[0].toLowerCase() : '';
        let args = cmdTokens.slice(1);

        let outputBuffer = [];
        let errorOccurred = false;

        function capturePrint(text, cls = '') {
            outputBuffer.push({ text, cls });
        }

        switch(cmd) {
            case 'help':
                capturePrint('Dostępne komendy powłoki systemowej:');
                capturePrint('  ls [-la] [dir]    - wyświetla zawartość katalogu');
                capturePrint('  pwd               - ścieżka bieżącego katalogu');
                capturePrint('  cd <dir>          - zmiana katalogu');
                capturePrint('  cat <file>        - wyświetlanie zawartości pliku');
                capturePrint('  touch <file>      - utworzenie pustego pliku');
                capturePrint('  mkdir <dir>       - utworzenie katalogu');
                capturePrint('  rm <file>         - usunięcie pliku');
                capturePrint('  grep <str> <file> - wyszukiwanie frazy w pliku');
                capturePrint('  ps [aux]          - lista procesów systemowych');
                capturePrint('  kill <pid>        - zamknięcie procesu po PID');
                capturePrint('  ping <host>       - wysyła pakiety ICMP (wpisz Ctrl+C lub zatrzymaj)');
                capturePrint('  uname [-a]        - informacje o jądrze systemowym');
                capturePrint('  whoami            - nazwa aktywnego użytkownika');
                capturePrint('  date              - aktualny czas systemowy w UTC');
                capturePrint('  history           - historia wpisanych poleceń');
                capturePrint('  clear             - wyczyszczenie ekranu terminala');
                break;

            case 'whoami':
                capturePrint('devlab');
                break;

            case 'date':
                capturePrint(new Date().toUTCString());
                break;

            case 'uname':
                if (args.includes('-a') || args.includes('-r')) {
                    capturePrint('Linux devlab-homelab 6.8.4-pve #1 SMP PREEMPT_DYNAMIC Proxmox VE x86_64 GNU/Linux');
                } else {
                    capturePrint('Linux');
                }
                break;

            case 'pwd':
                capturePrint(currentDir);
                break;

            case 'echo':
                capturePrint(args.join(' '));
                break;

            case 'history':
                commandHistory.forEach((h, idx) => {
                    capturePrint(`  ${idx + 1}  ${h}`);
                });
                break;

            case 'ls':
                let targetPath = args.filter(arg => !arg.startsWith('-'))[0] || currentDir;
                let dirObj = getDirObj(targetPath);
                if (dirObj && dirObj.type === 'dir') {
                    let items = Object.keys(dirObj.files).map(name => {
                        return dirObj.files[name].type === 'dir' ? name + '/' : name;
                    });
                    capturePrint(items.join('    '));
                } else {
                    capturePrint(`ls: cannot access '${targetPath}': No such file or directory`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'cd':
                let cdTarget = args[0];
                if (!cdTarget || cdTarget === '~') {
                    currentDir = '/home/devlab';
                } else {
                    let resolved = resolvePath(cdTarget);
                    let targetObj = getDirObj(resolved);
                    if (targetObj && targetObj.type === 'dir') {
                        currentDir = resolved;
                    } else {
                        capturePrint(`cd: ${cdTarget}: No such file or directory`, 'error');
                        errorOccurred = true;
                    }
                }
                updatePrompt();
                break;

            case 'cat':
                if (!args[0]) {
                    capturePrint('cat: missing file operand', 'error');
                    errorOccurred = true;
                    break;
                }
                let fileResolved = resolvePath(args[0]);
                let parentDirStr = fileResolved.substring(0, fileResolved.lastIndexOf('/')) || '/';
                let fileName = fileResolved.substring(fileResolved.lastIndexOf('/') + 1);
                let parentObj = getDirObj(parentDirStr);
                
                if (parentObj && parentObj.files && parentObj.files[fileName]) {
                    let targetFile = parentObj.files[fileName];
                    if (typeof targetFile === 'string') {
                        capturePrint(targetFile);
                    } else {
                        capturePrint(`cat: ${args[0]}: Is a directory`, 'error');
                        errorOccurred = true;
                    }
                } else {
                    capturePrint(`cat: ${args[0]}: No such file or directory`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'touch':
                if (!args[0]) {
                    capturePrint('touch: missing file operand', 'error');
                    errorOccurred = true;
                    break;
                }
                let touchResolved = resolvePath(args[0]);
                let tParentStr = touchResolved.substring(0, touchResolved.lastIndexOf('/')) || '/';
                let tFileName = touchResolved.substring(touchResolved.lastIndexOf('/') + 1);
                let tParentObj = getDirObj(tParentStr);
                if (tParentObj && tParentObj.files) {
                    if (!tParentObj.files[tFileName]) {
                        tParentObj.files[tFileName] = '';
                    }
                } else {
                    capturePrint(`touch: cannot touch '${args[0]}': No such directory`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'mkdir':
                if (!args[0]) {
                    capturePrint('mkdir: missing operand', 'error');
                    errorOccurred = true;
                    break;
                }
                let mkdirResolved = resolvePath(args[0]);
                let mParentStr = mkdirResolved.substring(0, mkdirResolved.lastIndexOf('/')) || '/';
                let mDirName = mkdirResolved.substring(mkdirResolved.lastIndexOf('/') + 1);
                let mParentObj = getDirObj(mParentStr);
                if (mParentObj && mParentObj.files) {
                    if (!mParentObj.files[mDirName]) {
                        mParentObj.files[mDirName] = { type: 'dir', files: {} };
                    } else {
                        capturePrint(`mkdir: cannot create directory '${args[0]}': File exists`, 'error');
                        errorOccurred = true;
                    }
                } else {
                    capturePrint(`mkdir: cannot create directory '${args[0]}': No such file or directory`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'rm':
                if (!args[0]) {
                    capturePrint('rm: missing operand', 'error');
                    errorOccurred = true;
                    break;
                }
                let rmResolved = resolvePath(args[0]);
                let rParentStr = rmResolved.substring(0, rmResolved.lastIndexOf('/')) || '/';
                let rFileName = rmResolved.substring(rmResolved.lastIndexOf('/') + 1);
                let rParentObj = getDirObj(rParentStr);
                if (rParentObj && rParentObj.files && rParentObj.files[rFileName]) {
                    delete rParentObj.files[rFileName];
                } else {
                    capturePrint(`rm: cannot remove '${args[0]}': No such file or directory`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'grep':
                if (args.length < 2) {
                    capturePrint('grep: usage: grep <pattern> <file>', 'error');
                    errorOccurred = true;
                    break;
                }
                let pattern = args[0];
                let grepFileResolved = resolvePath(args[1]);
                let gParentStr = grepFileResolved.substring(0, grepFileResolved.lastIndexOf('/')) || '/';
                let gFileName = grepFileResolved.substring(grepFileResolved.lastIndexOf('/') + 1);
                let gParentObj = getDirObj(gParentStr);
                
                if (gParentObj && gParentObj.files && typeof gParentObj.files[gFileName] === 'string') {
                    let lines = gParentObj.files[gFileName].split('\n');
                    lines.forEach(l => {
                        if (l.includes(pattern)) capturePrint(l);
                    });
                } else {
                    capturePrint(`grep: ${args[1]}: No such file or directory`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'ps':
                capturePrint('  PID TTY          TIME CMD');
                activeProcesses.forEach(p => {
                    capturePrint(`${String(p.pid).padStart(5)} pts/0    00:00:00 ${p.command}`);
                });
                break;

            case 'kill':
                if (!args[0]) {
                    capturePrint('kill: usage: kill <PID>', 'error');
                    errorOccurred = true;
                    break;
                }
                let pidToKill = parseInt(args[0], 10);
                let idx = activeProcesses.findIndex(p => p.pid === pidToKill);
                if (idx !== -1) {
                    if (pidToKill === 1) {
                        capturePrint('kill: (1) - Operation not permitted (Init process)', 'error');
                        errorOccurred = true;
                    } else {
                        activeProcesses.splice(idx, 1);
                        capturePrint(`Process ${pidToKill} terminated successfully.`);
                    }
                } else {
                    capturePrint(`kill: (${pidToKill}) - No such process`, 'error');
                    errorOccurred = true;
                }
                break;

            case 'ping':
                let host = args[0] || '1.1.1.1';
                capturePrint(`PING ${host} (${host}) 56(84) bytes of data.`);
                
                // Specjalna obsługa prawdziwego, asynchronicznego pingu z przerwaniem
                if (activeInterval) clearInterval(activeInterval);
                terminalInput.disabled = true;
                
                let seq = 1;
                let pingCount = 0;
                
                activeInterval = setInterval(() => {
                    pingCount++;
                    let timeMs = (Math.random() * 4 + 8).toFixed(2);
                    let lineDiv = document.createElement('div');
                    lineDiv.className = 'terminal-output-line';
                    lineDiv.textContent = `64 bytes from ${host}: icmp_seq=${seq++} ttl=58 time=${timeMs} ms`;
                    terminalHistory.appendChild(lineDiv);
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                    
                    if (pingCount >= 5) {
                        clearInterval(activeInterval);
                        activeInterval = null;
                        let statDiv = document.createElement('div');
                        statDiv.className = 'terminal-output-line';
                        statDiv.textContent = `--- ${host} ping statistics ---\n5 packets transmitted, 5 received, 0% packet loss, time 4005ms`;
                        terminalHistory.appendChild(statDiv);
                        terminalInput.disabled = false;
                        terminalInput.focus();
                    }
                }, 1000);
                return; // Przerywamy standardowy cykl wypisania bufora dla asynchronicznego pingu

            case 'clear':
                terminalHistory.innerHTML = '';
                return;

            default:
                capturePrint(`bash: ${cmd}: command not found`, 'error');
                errorOccurred = true;
                break;
        }

        // Obsługa zapisu/przekierowania do pliku (> lub >>)
        if (redirectFile && !errorOccurred) {
            let contentToSave = outputBuffer.map(o => o.text).join('\n');
            let fResolved = resolvePath(redirectFile);
            let fParentStr = fResolved.substring(0, fResolved.lastIndexOf('/')) || '/';
            let fFileName = fResolved.substring(fResolved.lastIndexOf('/') + 1);
            let fParentObj = getDirObj(fParentStr);
            
            if (fParentObj && fParentObj.files) {
                if (appendMode && typeof fParentObj.files[fFileName] === 'string') {
                    fParentObj.files[fFileName] += '\n' + contentToSave;
                } else {
                    fParentObj.files[fFileName] = contentToSave;
                }
            }
        } else {
            outputBuffer.forEach(o => printOutput(o.text, o.cls));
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
        if(!terminalInput.disabled) terminalInput.focus();
    });

    updatePrompt();
</script>