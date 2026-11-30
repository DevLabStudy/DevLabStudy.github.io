---
layout: poradnik
title: "Jak połączyć Cisco Packet Tracer z GitHub Copilot przez serwer MCP?"
description: "Zautomatyzuj konfigurację routerów, switchy, VLAN-ów i routingu w Cisco Packet Tracer za pomocą AI. Kompletny poradnik instalacji packet-tracer-mcp na Windows 11 z obejściem blokady Smart App Control."
date: 2026-12-03
category: "Sieci"
tags: [cisco, packet-tracer, mcp, github-copilot, ai, automatyzacja, windows-11]
pdf_url: "/assets/downloads/pdfs/packet-tracer-mcp.pdf"
---

# Integracja Cisco Packet Tracer z GitHub Copilot przez serwer MCP (`packet-tracer-mcp`)

Dokumentacja techniczna obejmująca instalację, konfigurację mostka MCP w aplikacji GitHub Copilot, rozwiązanie problemów z polityką bezpieczeństwa systemu Windows 11 (`os error 4551`) oraz sprawdzone prompty do automatyzacji zadań sieciowych w Cisco Packet Tracer.

---

## 1. Wymagania wstępne

* **System operacyjny:** Windows 10 / Windows 11 (x64)
* **Cisco Packet Tracer:** Zainstalowana wtyczka **MCP Builder / MCP Control Center** dostępna w menu górnym (`Extensions → MCP BUILDER`).
* **GitHub Copilot:** Aplikacja desktopowa lub środowisko wspierające lokalne serwery **Model Context Protocol (MCP)**.
* **Środowisko Python:** Oficjalna, podpisana cyfrowo dystrybucja Python 3.12 (kluczowa dla ominięcia blokad Smart App Control).

---

## 2. Rozwiązanie problemu z Windows Smart App Control (`os error 4551`)

### Diagnoza błędu

Podczas próby uruchomienia serwera przez menedżer pakietów `uvx` (np. `uvx --python 3.11 packet-tracer-mcp --stdio`), system Windows 11 blokuje dynamicznie generowane i niepodpisane pliki wykonywalne `.exe` oraz biblioteki `.pyd` (np. `_ctypes.pyd`) w katalogu pamięci podręcznej `uv`:

```text
error: Failed to spawn: packet-tracer-mcp
  cause: Zasady kontroli aplikacji zablokowały ten plik. (os error 4551)
```

### Rozwiązanie (bez wyłączania zabezpieczeń systemu Windows)

Zamiast uruchamiać niepodpisane binaria z `uv`, należy zainstalować oficjalnie podpisany cyfrowo pakiet **Python 3.12** i wywoływać serwer MCP bezpośrednio jako moduł Pythona (`python.exe -m packet_tracer_mcp.server`).

#### Krok 1: Instalacja oficjalnego Pythona 3.12

W terminalu **PowerShell** wykonaj:

```powershell
winget install Python.Python.3.12 --accept-package-agreements --accept-source-agreements
```

Sprawdź dokładną ścieżkę do zainstalowanego pliku wykonywalnego `python.exe`:

```powershell
py -3.12 -c "import sys; print(sys.executable)"
```

Przykładowy wynik (skopiuj go — będzie potrzebny w GitHub Copilot):

```text
C:\Users\<TWOJA_NAZWA_UZYTKOWNIKA>\AppData\Local\Programs\Python\Python312\python.exe
```

#### Krok 2: Instalacja pakietu `packet-tracer-mcp`

```powershell
py -3.12 -m pip install packet-tracer-mcp
```

---

## 3. Generowanie tokenu bezpieczeństwa (`bridge_token`)

Mostek w Cisco Packet Tracerze wymaga obecności lokalnego pliku uwierzytelniającego `bridge_token` w katalogu `%LOCALAPPDATA%\packet-tracer-mcp\`.

1. Uruchom jednorazowo serwer w terminalu PowerShell, aby zainicjować katalog i token:
   ```powershell
   & "C:\Users\<TWOJA_NAZWA_UZYTKOWNIKA>\AppData\Local\Programs\Python\Python312\python.exe" -m packet_tracer_mcp.server --stdio
   ```
2. Gdy kursor zatrzyma się w nowej linii bez błędów (serwer nasłuchuje na `stdio`), odczekaj 2 sekundy i przerwij proces skrótem **`Ctrl + C`**.
3. Zweryfikuj utworzenie pliku tokenu:
   ```powershell
   Test-Path "$env:LOCALAPPDATA\packet-tracer-mcp\bridge_token"
   ```
   Oczekiwany wynik: **`True`**.

---

## 4. Konfiguracja w aplikacji GitHub Copilot (krok po kroku)

Połączenie możesz skonfigurować na dwa sposoby: **wyklikując formularz w aplikacji GitHub Copilot** lub **zapisując bezpośrednio plik konfiguracyjny JSON**.

### Metoda A: Konfiguracja przez interfejs graficzny (GUI) w GitHub Copilot

1. Otwórz aplikację **GitHub Copilot** i przejdź w lewym menu do zakładki **Customize** (lub kliknij ikonę narzędzi w polu czatu) → wybierz **MCP Servers** → kliknij **Add MCP Server** (lub **Edit mcp-config.json**).
2. Wypełnij pola formularza dokładnie następującymi wartościami:

| Pole w formularzu Copilot | Co wpisać | Przykład / Uwagi |
| :--- | :--- | :--- |
| **Server Name / ID** | `packet-tracer` | Dowolna nazwa identyfikująca serwer (bez spacji). |
| **Type / Transport** | `stdio` | Komunikacja lokalna przez standardowe wejście/wyjście. |
| **Command** | `C:\Users\<TWOJA_NAZWA>\AppData\Local\Programs\Python\Python312\python.exe` | Pełna ścieżka zwrócona wcześniej przez polecenie `py -3.12 -c "import sys; print(sys.executable)"`. |
| **Arguments (Args)** | `-m` (pierwszy argument)<br>`packet_tracer_mcp.server` (drugi argument)<br>`--stdio` (trzeci argument) | Wpisz każdy argument osobno (lub oddzielony spacją w zależności od widoku formularza). |
| **Environment Variables** | *(pozostaw puste)* | Nie są wymagane żadne dodatkowe zmienne środowiskowe. |

3. Zatwierdź przyciskiem **Save** i kliknij **Try again** / **Restart**, aby uruchomić serwer.

---

### Metoda B: Bezpośrednia edycja pliku `mcp-config.json`

Plik konfiguracyjny serwerów MCP dla aplikacji GitHub Copilot znajduje się w lokalizacji:
`C:\Users\<TWOJA_NAZWA_UZYTKOWNIKA>\.copilot\mcp-config.json`

#### Gotowa zawartość pliku JSON

Pamiętaj, że w formacie JSON ścieżka do `python.exe` musi zawierać **podwójne ukośniki wsteczne (`\\`)**:

```json
{
  "mcpServers": {
    "packet-tracer": {
      "command": "C:\\Users\\<TWOJA_NAZWA_UZYTKOWNIKA>\\AppData\\Local\\Programs\\Python\\Python312\\python.exe",
      "args": [
        "-m",
        "packet_tracer_mcp.server",
        "--stdio"
      ]
    }
  }
}
```

#### Automatyczny zapis konfiguracji przez PowerShell

```powershell
$pythonPath = (py -3.12 -c "import sys; print(sys.executable)").Replace('\', '\\')
$json = "{`"mcpServers`":{`"packet-tracer`":{`"command`":`"$pythonPath`",`"args`":[`"-m`",`"packet_tracer_mcp.server`",`"--stdio`"]}}}"
Set-Content -Path "$env:USERPROFILE\.copilot\mcp-config.json" -Value $json -Encoding UTF8
```

---

## 5. Uruchomienie i weryfikacja połączenia

1. **Cisco Packet Tracer:**
   * Otwórz menu górne **Extensions → MCP BUILDER**.
   * Jeśli okno było otwarte wcześniej z komunikatem `Security token missing`, zamknij je (`X`) i otwórz ponownie.
   * Poprawny status w **MCP Control Center**:
     * `HTTP bridge :54321 · live` (zielony)
     * `File bridge Active` (zielony)
     * `Token Loaded` (zielony)
2. **GitHub Copilot:**
   * W zakładce **Customize → MCP Servers** sprawdź, czy przy serwerze `packet-tracer` zniknął czerwony wykrzyknik błędu.
   * Otwórz nową sesję czatu (**`+ New`**) i upewnij się, że w dolnym pasku wybrany jest kontekst lokalny (**`This computer`**).
   * Przy pierwszym wywołaniu narzędzia przez AI zatwierdź uprawnienie klikając **Allow** (lub *Allow for this session*).

---

## 6. Dobre praktyki i rozwiązywanie typowych problemów

| Problem / Objaw | Przyczyna | Rozwiązanie |
| :--- | :--- | :--- |
| **Agent zapętla się w PowerShellu** (`Write-Output 'Ready'`) | Model w długim wątku zaczyna odpytywać powłokę zamiast wywoływać narzędzia MCP. | Zatrzymaj generowanie (**Stop**) i wpisz: *"Przestań używać PowerShella. Użyj wyłącznie narzędzi z serwera MCP `packet-tracer`."* |
| **Zerwanie transportu MCP** podczas masowej konfiguracji hostów | Równoległe wysyłanie zbyt wielu komend IP/DHCP do mostka HTTP w jednej chwili. | Wydaj polecenie dokończenia brakujących hostów sekwencyjnie (*"konfiguruj stacje po kolei, nie równolegle"*). |
| **Brak polskich znaków w Cisco IOS** (np. `Michał` → `Micha`) | Parser CLI w Cisco Packet Tracerze odrzuca znaki spoza ASCII (np. `ł`, `ą`, `ę`). | W nazwach VLAN-ów, haseł i hostów w CLI IOS stosuj nazwy bez polskich znaków diakrytycznych. |
| **Limit kroków tury agenta** (`Continue Packet Tracer setup`) | Pojedyncza odpowiedź agenta osiągnęła limit wywołań narzędzi (~50–70 wywołań). | Wpisz krótkie polecenie: *"Kontynuuj konfigurację w Packet Tracerze i dokończ brakujące elementy."* |
| **Utrata konfiguracji po restarcie routera w symulacji** | Konfiguracja pozostała tylko w `running-config` (RAM). | Zawsze wymuszaj na końcu zapisanie konfiguracji do NVRAM komendą `write memory` (`wr`). |

---

## 7. Szablon sprawdzonego promptu produkcyjnego

Poniższy prompt należy wkleić w nowej sesji czatu GitHub Copilot wraz z załączonym obrazkiem topologii:

```text
Połącz się z Cisco Packet Tracer przez serwer MCP `packet-tracer` i wykonaj kompletne zadanie sieciowe na żywo (show it in Packet Tracer) zgodnie z załączonym obrazkiem topologii oraz poniższą specyfikacją.
Pracuj wyłącznie przy użyciu narzędzi MCP `packet-tracer` (nie używaj terminala/PowerShella). Najpierw sprawdź dostępne modele urządzeń i portów w Packet Tracerze.

DANE DO KONFIGURACJI:
- Nazwy VLAN-ów: [Imie1, Imie2, ...] (bez polskich znaków)
- Hasło dostępowe (enable secret, console 0, vty 0 15): [Haslo]
- Adresacja WAN i LAN (VLSM): [Wklej wyliczone podsieci, maski, bramy i zakresy hostów]

WYMAGANIA TECHNICZNE:
1. Ustaw nazwy routerów (hostname) zgodnie z topologią i zabezpiecz wszystkie routery oraz switche hasłem.
2. Na interfejsach Serial DCE ustaw `clock rate 64000`.
3. Skonfiguruj routing dynamiczny RIPv2 (`router rip`, `version 2`, `no auto-summary`) na wszystkich routerach.
4. Skonfiguruj sieci VLAN na switchach oraz Router-on-a-Stick (`encapsulation dot1Q`) na podinterfejsach routerów.
5. Na każdym switchu włącz Port Security (`switchport mode access`, `switchport port-security`) na wybranym porcie dostępowym.
6. Skonfiguruj pule DHCP na routerach, wykluczając adresy bram oraz statyczne adresy drukarek (`ip dhcp excluded-address`).
7. Przypisz drukarkom statyczne adresy IP, a komputery PC ustaw na DHCP (konfiguruj końcówki po kolei, nie równolegle).
8. Zapisz konfigurację w NVRAM na wszystkich urządzeniach (`write memory`) i zweryfikuj komunikację ICMP (`ping`) między wszystkimi sieciami.
```