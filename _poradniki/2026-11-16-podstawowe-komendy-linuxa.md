---
layout: poradnik
title: "Kompletny przewodnik po terminalu Linux — podstawowe komendy dla każdej dystrybucji"
description: "Praktyczna ściągawka i instrukcja obsługi wiersza poleceń (CLI) w systemach Linux. Nawigacja po systemie plików, uprawnienia, procesy, sieć oraz menedżery pakietów (APT, DNF, Pacman, Zypper)."
date: 2026-11-16
category: "LINUX / ADMINISTRACJA"
pdf_url: "/assets/downloads/pdfs/linux-komendy.pdf"
---

> **Chcesz swobodnie zarządzać serwerem, kontenerem LXC lub stacją roboczą z poziomu konsoli?** Ten poradnik zbiera najważniejsze polecenia powłoki Bash/Zsh działające niezależnie od używanej dystrybucji Linuxa.

<div style="background: color-mix(in srgb, var(--accent-secondary, #0ea5e9) 8%, var(--card-bg, #0b1120)); border: 1px solid color-mix(in srgb, var(--accent-secondary, #0ea5e9) 35%, transparent); border-radius: 12px; padding: 20px 24px; margin: 24px 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;">
    <div>
        <div style="font-family: 'JetBrains Mono', monospace; font-weight: 800; font-size: 1rem; color: var(--text-main, #ffffff); margin-bottom: 4px;">
            Wolisz czytać offline?
        </div>
        <div style="font-family: 'Inter', sans-serif; font-size: 0.85rem; color: var(--text-muted, #94a3b8);">
            Pobierz kompletną, sformatowaną instrukcję krok po kroku w formacie PDF.
        </div>
    </div>
    <a href="/assets/downloads/pdfs/linux-komendy.pdf" download="linux-komendy.pdf" style="display: inline-flex; align-items: center; gap: 8px; background: var(--accent-secondary, #38bdf8); color: #050b14; font-family: 'JetBrains Mono', monospace; font-weight: 800; font-size: 0.82rem; padding: 11px 20px; border-radius: 8px; text-decoration: none; text-transform: uppercase; box-shadow: 0 0 20px color-mix(in srgb, var(--accent-secondary, #38bdf8) 35%, transparent); transition: transform 0.2s ease;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        POBIERZ PDF
    </a>
</div>

---

## 1. Nawigacja i zarządzanie plikami oraz katalogami

Struktura katalogów w systemie Linux opiera się na jednym drzewie zaczynającym się od katalogu głównego (`/`). Większość operacji na plikach wykonasz za pomocą kilku podstawowych narzędzi:

* `pwd` — wyświetla pełną ścieżkę bieżącego katalogu roboczego (*Print Working Directory*).
* `ls -la` — listuje wszystkie pliki i katalogi (wraz z ukrytymi zaczynającymi się od kropki) oraz ich uprawnieniami i rozmiarem.
* `cd /sciezka/do/katalogu` — zmienia bieżący katalog (`cd ..` cofa o poziom wyżej, `cd ~` przenosi do katalogu domowego).
* `mkdir -p projekt/src` — tworzy nowy katalog wraz z brakującymi katalogami nadrzędnymi.
* `cp -r zrodlo/ cel/` — kopiuje pliki lub całe katalogi rekurencyjnie (`-r`).
* `mv stara_nazwa.txt nowa_nazwa.txt` — przenosi pliki lub zmienia ich nazwę.
* `rm -rf katalog/` — trwale usuwa pliki lub niepuste katalogi bez pytania o potwierdzenie (używaj ostrożnie).
* `cat`, `less`, `head -n 20`, `tail -f /var/log/syslog` — podgląd zawartości plików tekstowych oraz śledzenie logów systemowych na żywo.

---

## 2. Uprawnienia, właściciele i praca z kontem root

Linux jest systemem wieloużytkownikowym, w którym każdy plik i katalog posiada określonego właściciela, grupę oraz zestaw praw dostępu (odczyt `r=4`, zapis `w=2`, wykonanie `x=1`):

1. **Podnoszenie uprawnień:** Poprzedzenie polecenia komendą `sudo` (np. `sudo apt update`) wykonuje je z uprawnieniami administratora (`root`).
2. **Zmiana uprawnień (`chmod`):**
   * `chmod +x skrypt.sh` — nadaje plikowi prawo do uruchamiania jako program.
   * `chmod 640 tajny_plik.conf` — ustawia pełny odczyt/zapis dla właściciela (`6`), tylko odczyt dla grupy (`4`) i brak dostępu dla pozostałych (`0`).
3. **Zmiana właściciela (`chown`):**
   * `sudo chown -R uzytkownik:grupa /var/www/html` — zmienia właściciela i grupę dla całego katalogu i jego zawartości.

---

## 3. Zarządzanie pakietami w najpopularniejszych dystrybucjach

Podstawowe narzędzia GNU/Linux są wspólne dla wszystkich systemów, natomiast instalacja oprogramowania zależy od rodziny dystrybucji:

| Rodzina / Dystrybucja | Menedżer pakietów | Aktualizacja listy i systemu | Instalacja pakietu | Usuwanie pakietu |
| :--- | :--- | :--- | :--- | :--- |
| **Debian / Ubuntu / Mint / Kali** | `apt` | `sudo apt update && sudo apt upgrade -y` | `sudo apt install <pakiet>` | `sudo apt remove <pakiet>` |
| **Fedora / RHEL / Rocky / Alma** | `dnf` | `sudo dnf upgrade --refresh` | `sudo dnf install <pakiet>` | `sudo dnf remove <pakiet>` |
| **Arch Linux / Manjaro / EndeavourOS** | `pacman` | `sudo pacman -Syu` | `sudo pacman -S <pakiet>` | `sudo pacman -Rns <pakiet>` |
| **openSUSE Leap / Tumbleweed** | `zypper` | `sudo zypper refresh && sudo zypper update` | `sudo zypper install <pakiet>` | `sudo zypper remove <pakiet>` |
| **Alpine Linux (kontenery / Docker)** | `apk` | `apk update && apk upgrade` | `apk add <pakiet>` | `apk del <pakiet>` |

---

## 4. Monitorowanie zasobów, procesów i dysków

Do szybkiej diagnostyki obciążenia serwera lub stacji roboczej służą wbudowane narzędzia systemowe:

* `htop` lub `top` — interaktywny podgląd użycia CPU, pamięci RAM, swap oraz aktywnych procesów.
* `ps aux | grep nazwa` — wyszukuje konkretny uruchomiony proces i jego identyfikator **PID**.
* `kill -9 <PID>` — wymusza natychmiastowe zakończenie zawieszonego procesu o podanym numerze PID.
* `free -h` — wyświetla zużycie pamięci RAM i przestrzeni wymiany w czytelnych jednostkach (`Gi`, `Mi`).
* `df -h` — pokazuje wolne i zajęte miejsce na wszystkich zamontowanych partycjach.
* `du -sh *` — oblicza sumaryczny rozmiar każdego pliku i podkatalogu w bieżącej lokalizacji.
* `lsblk` — prezentuje drzewo dysków fizycznych, partycji oraz punktów montowania.

---

## 5. Usługi systemowe (systemd) i diagnostyka sieci

W nowoczesnych dystrybucjach za uruchamianie demonów i usług w tle odpowiada `systemd`, a konfigurację sieciową sprawdzisz za pomocą pakietu `iproute2`:

1. **Kontrola usług (`systemctl`):**
   * `sudo systemctl status nginx` — sprawdza aktualny stan usługi i ostatnie wpisy z jej dziennika.
   * `sudo systemctl restart ssh` — restartuje usługę po zmianie pliku konfiguracyjnego.
   * `sudo systemctl enable --now docker` — włącza autostart usługi przy rozruchu systemu i uruchamia ją natychmiast.
   * `journalctl -u nginx -n 50 --no-pager` — wyświetla ostatnie 50 linii logów konkretnej usługi.
2. **Narzędzia sieciowe:**
   * `ip a` oraz `ip r` — wyświetla przypisane adresy IP na interfejsach sieciowych oraz tablicę routingu (bramę domyślną).
   * `ss -tulpn` — pokazuje wszystkie otwarte porty nasłuchujące TCP/UDP wraz z przypisanymi do nich procesami.
   * `ping -c 4 1.1.1.1` — testuje łączność sieciową i opóźnienia.
   * `curl -I https://devlabstudy.ovh` — pobiera nagłówki odpowiedzi HTTP serwera.
   * `ssh uzytkownik@192.168.9.10` — nawiązuje szyfrowane połączenie zdalne z innym hostem.