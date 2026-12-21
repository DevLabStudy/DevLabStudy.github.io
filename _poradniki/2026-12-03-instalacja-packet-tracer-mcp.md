---
layout: poradnik
title: "Jak połączyć Cisco Packet Tracer z GitHub Copilot przez serwer MCP?"
description: "Zautomatyzuj konfigurację routerów, switchy, VLAN-ów i routingu w Cisco Packet Tracer za pomocą AI. Kompletny poradnik instalacji wtyczki MCP Control Center oraz serwera packet-tracer-mcp na Windows 11 z obejściem blokady Smart App Control."
date: 2026-12-03
category: "Sieci"
tags: [ai, automatyzacja, cisco, github-copilot, mcp, packet-tracer, windows-11]
pdf_url: "/assets/downloads/pdfs/packet-tracer-mcp.pdf"
audio: "/nagrania_glosowe/poradniki/2026-12-03-instalacja-packet-tracer-mcp/audio/lektor.mp3"
---

## Integracja Cisco Packet Tracer z GitHub Copilot przez serwer MCP (`packet-tracer-mcp`)

Dokumentacja techniczna obejmująca pobranie i instalację rozszerzenia **MCP Control Center** w programie Cisco Packet Tracer, konfigurację lokalnego serwera MCP w aplikacji GitHub Copilot, obejście blokady bezpieczeństwa systemu Windows 11 (`os error 4551`) oraz gotowe prompty sterujące.

---

## 1. Wymagania wstępne

* **System operacyjny:** Windows 10 / Windows 11 (x64)
* **Cisco Packet Tracer:** Wersja **8.2 lub nowsza** (przetestowano również na **9.0 / 9.0.1**)
* **GitHub Copilot:** Aplikacja desktopowa lub środowisko wspierające lokalne serwery **Model Context Protocol (MCP)**
* **Środowisko Python:** Oficjalna, podpisana cyfrowo dystrybucja **Python 3.12** (niezbędna do ominięcia blokady Smart App Control w Windows 11)

---

## 2. Pobranie i instalacja rozszerzenia w Cisco Packet Tracer (`MCP-Control-Center.pts`)

Pakiet instalowany przez `pip` zawiera wyłącznie serwer pośredniczący w Pythonie — do działania na żywo wewnątrz Packet Tracera wymagana jest dodatkowa wtyczka **MCP Control Center (V6)** dystrybuowana w sekcji *Releases* repozytorium.

### Krok 1: Pobranie pliku wtyczki `.pts`
1. Wejdź na stronę wydania **v0.12.0**:  
   [https://github.com/Mats2208/MCP-Packet-Tracer/releases/tag/v0.12.0](https://github.com/Mats2208/MCP-Packet-Tracer/releases/tag/v0.12.0)
2. Przewiń na dół strony do sekcji **Assets** i pobierz plik rozszerzenia:  
   **`MCP-Control-Center.pts`**

### Krok 2: Instalacja rozszerzenia w katalogu Packet Tracera
1. Zamknij program **Cisco Packet Tracer**, jeśli jest obecnie uruchomiony.
2. Skopiuj pobrany plik `MCP-Control-Center.pts` do katalogu `extensions` w folderze instalacyjnym Packet Tracera (wymaga uprawnień administratora):
   ```text
   C:\Program Files\Cisco Packet Tracer 8.2.2\extensions\
   ```
   *(Uwaga: nazwa folderu może różnić się numerem wersji, np. `Cisco Packet Tracer 9.0.1\extensions\`).*
3. Uruchom **Cisco Packet Tracer**. Przy pierwszym starcie program wyświetli komunikat:  
   *"Detected a new script module... Do you want to enable it?"* — kliknij **Yes** (lub aktywuj moduł w menu **Extensions → Scripting → Configure Script Modules**).
4. Od tej pory w górnym menu dostępna będzie opcja **Extensions → MCP BUILDER** (otwierająca panel *MCP Control Center*).

---

## 3. Instalacja serwera Python i obejście błędu Windows (`os error 4551`)

### Diagnoza błędu Smart App Control
Podczas próby uruchomienia serwera przez menedżer pakietów `uvx` (`uvx packet-tracer-mcp --stdio`), funkcja **Inteligentna kontrola aplikacji (Smart App Control)** w Windows 11 blokuje niepodpisane cyfrowo pliki wykonywalne `.exe` oraz dynamiczne biblioteki `.pyd` (np. `_ctypes.pyd`) w pamięci podręcznej `uv`:

```text
error: Failed to spawn: packet-tracer-mcp
  cause: Zasady kontroli aplikacji zablokowały ten plik. (os error 4551)
```

### Rozwiązanie (bez wyłączania zabezpieczeń systemu Windows)
Zamiast uruchamiać niepodpisane binaria z `uv`, zainstaluj oficjalnie podpisany cyfrowo pakiet **Python 3.12** i uruchamiaj serwer MCP bezpośrednio jako moduł Pythona (`python.exe -m packet_tracer_mcp.server`).

#### Krok 1: Instalacja oficjalnego Pythona 3.12
W terminalu **PowerShell** wykonaj:
```powershell
winget install Python.Python.3.12 --accept-package-agreements --accept-source-agreements
```

Odczytaj dokładną ścieżkę do pliku wykonywalnego `python.exe`:
```powershell
py -3.12 -c "import sys; print(sys.executable)"
```
Przykładowy wynik (skopiuj go — będzie potrzebny w konfiguracji GitHub Copilota):
```text
C:\Users\<TWOJA_NAZWA_UZYTKOWNIKA>\AppData\Local\Programs\Python\Python312\python.exe
```

#### Krok 2: Instalacja pakietu `packet-tracer-mcp`
```powershell
py -3.12 -m pip install packet-tracer-mcp
```

---

## 4. Generowanie tokenu bezpieczeństwa (`bridge_token`)

Mostek *MCP Control Center* w Cisco Packet Tracerze wymaga obecności lokalnego pliku uwierzytelniającego `bridge_token` w katalogu `%LOCALAPPDATA%\packet-tracer-mcp\`.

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

## 5. Konfiguracja w aplikacji GitHub Copilot

Połączenie można skonfigurować przez formularz w interfejsie graficznym aplikacji lub bezpośrednio w pliku JSON.

### Metoda A: Konfiguracja przez interfejs graficzny (GUI) w GitHub Copilot
1. Otwórz aplikację **GitHub Copilot** i przejdź do sekcji **Customize → MCP Servers → Add MCP Server**.
2. Wypełnij pola formularza dokładnie następującymi wartościami:

| Pole w formularzu Copilot | Co wpisać | Uwagi techniczne |
| :--- | :--- | :--- |
| **Server Name / ID** | `packet-tracer` | Dowolny identyfikator serwera (bez spacji). |
| **Type / Transport** | `stdio` | Komunikacja lokalna przez standardowe wejście/wyjście. |
| **Command** | `C:\Users\<TWOJA_NAZWA>\AppData\Local\Programs\Python\Python312\python.exe` | Pełna ścieżka do podpisanego cyfrowo `python.exe`. |
| **Arguments** | `-m packet_tracer_mcp.server --stdio` | Uruchamia moduł serwera z pominięciem blokowanego pliku `.exe`. |

### Metoda B: Bezpośrednia edycja pliku `mcp-config.json`
Zapisz poniższą konfigurację w pliku `%USERPROFILE%\.copilot\mcp-config.json` (pamiętając o podwójnych ukośnikach `\\` w ścieżkach Windows):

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

---

## 6. Uruchomienie i weryfikacja połączenia

1. W **Cisco Packet Tracer** wybierz z górnego menu **Extensions → MCP BUILDER**.
2. W oknie **MCP Control Center** sprawdź, czy wszystkie trzy wskaźniki świecą się na zielono:
   * **HTTP bridge :54321 • live**
   * **File bridge Active**
   * **Token Loaded**
3. W **GitHub Copilot** kliknij **Try again** obok serwera `packet-tracer` (czerwony wykrzyknik zniknie), otwórz nową sesję czatu (**`+ New`**) i upewnij się, że aktywny jest tryb lokalny **This computer**.

---

## 7. Rozwiązywanie typowych problemów

| Objaw / Błąd | Przyczyna | Sposób naprawy |
| :--- | :--- | :--- |
| Brak opcji `MCP BUILDER` w menu `Extensions` | Brak pliku `.pts` lub brak zgody na uruchomienie skryptu. | Skopiuj `MCP-Control-Center.pts` z wydania `v0.12.0` do folderu `extensions` i włącz go w *Configure Script Modules*. |
| `os error 4551` przy starcie serwera | Smart App Control blokuje niepodpisany plik `.exe` z pamięci `uv`. | Użyj podpisanego `python.exe` 3.12 z flagą `-m packet_tracer_mcp.server`. |
| `Security token missing` w Packet Tracerze | Brak pliku `bridge_token` w `AppData\Local\packet-tracer-mcp`. | Uruchom serwer raz w PowerShellu, naciśnij `Ctrl + C` i otwórz ponownie okno *MCP Builder*. |
| Agent zapętla się na komendach powłoki | Model stracił kontekst narzędzi MCP po chwilowym rozłączeniu. | Zatrzymaj generowanie (*Stop*) i nakaż używanie wyłącznie narzędzi MCP `packet-tracer`. |
| Brak polskich znaków w nazwach VLAN / haseł | Ograniczenie parsera Cisco IOS w Packet Tracerze (ucina m.in. znak `ł`). | Stosuj w CLI nazwy urządzeń, VLAN-ów i haseł bez polskich znaków diakrytycznych. |

---

## 8. Szablon promptu sterującego dla agenta AI

Do nowej sesji czatu w GitHub Copilot dołącz plik z wyliczoną adresacją (`.md`) oraz zrzut ekranu topologii, a następnie wklej poniższe polecenie:

```text
Połącz się z Cisco Packet Tracer przez serwer MCP `packet-tracer` i wykonaj kompletne zadanie sieciowe na żywo zgodnie z załączoną specyfikacją oraz obrazkiem topologii.
Pracuj wyłącznie przy użyciu narzędzi MCP `packet-tracer` (nie używaj terminala/PowerShella). Najpierw sprawdź dostępne modele urządzeń i nazwy portów w Packet Tracerze.

1. Zbuduj topologię, połącz urządzenia i nadaj routerom nazwy zgodne z rysunkiem.
2. Skonfiguruj adresację VLSM, ustaw `clock rate 64000` na interfejsach Serial DCE, zabezpiecz routery i switche hasłami (`enable secret`, `console 0`, `vty 0 15`) oraz włącz `switchport port-security` na przełącznikach.
3. Utwórz sieci VLAN oraz podinterfejsy Router-on-a-Stick (`encapsulation dot1Q`), uruchom routing RIPv2 (`version 2`, `no auto-summary`), skonfiguruj pule DHCP z wykluczeniem bram oraz statycznych adresów drukarek (`ip dhcp excluded-address`).
4. Zapisz konfigurację w NVRAM (`write memory`) i potwierdź pełną komunikację `ping` między wszystkimi podsieciami oraz sieciami VLAN.
```