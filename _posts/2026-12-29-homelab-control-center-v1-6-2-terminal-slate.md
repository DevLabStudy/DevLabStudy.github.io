---
layout: post
title: "Homelab Control Center v1.6.2 i Mobile v1.1.3: Terminal Slate, skaner LAN /24 i synchronizacja SSH/WoL"
date: 2026-12-29
category: HOMELAB
author: Tobiasz Kajzer
description: "Podsumowanie przebudowy obu aplikacji DevLabStudy: nowy motyw Terminal Slate, okno ScanResultsWindow z rozpoznawaniem vendorów po MAC i porcie 8291, pomiar pingu <1 ms, terminal SSH i pełna synchronizacja z Androidem."
tags:
  - homelab-control-center
  - wpfcsharp
  - android
  - terminal-slate
  - mikrotik
  - ssh
---

Wydaliśmy równoległą aktualizację obu części ekosystemu zarządzania domowym laboratorium: **Homelab Control Center v1.6.2** (Windows x64) oraz **Homelab Control Center Mobile v1.1.3** (Android). W tej serii wydań skupiliśmy się na spójności wizualnej, prawdziwej diagnostyce sieciowej w podsieci `/24` oraz wygodzie codziennej pracy przez SSH i Wake-on-LAN.

## 1. Spójny motyw Terminal Slate na PC i Androidzie

Obie aplikacje korzystają teraz z jednej, spójnej palety **Terminal Slate**:

- Tło bazowe: `#0A0B0E`
- Powierzchnie i karty: `#111318`
- Obramowania i separatory: `#222938`
- Akcent i przyciski główne: `#3898B8` (hover `#2C7A94`)
- Tekst główny i drugorzędny: `#F1F5F9` / `#94A3B8`

Na Windowsie poprawiliśmy przy okazji kontrasty w oknach modalnych (`AddServerWindow`, `CustomInputDialog`, `ScanResultsWindow`), marginesy w sekcji **Ustawienia i Logi** (pełna czytelność pierwszego wiersza w `EventLogControl` oraz dolny odstęp pod przyciskami eksportu/importu JSON) i ograniczenie kliknięcia na karcie hosta wyłącznie do lewego przycisku myszy (prawy przycisk bez przeszkód otwiera menu kontekstowe edycji). Na Androidzie wyrównaliśmy `Theme.kt`, górne paski oraz przejścia nawigacji (`fadeIn` / `fadeOut`), eliminując wizualne przeskoki podczas cofania.

## 2. Skaner podsieci `/24` z oknem `ScanResultsWindow`

Dotychczasowe proste powiadomienie systemowe po skanowaniu sieci zostało zastąpione dedykowanym oknem **`ScanResultsWindow`** zaprojektowanym w stylu Terminal Slate:

- zbiorcza tabela wszystkich wykrytych urządzeń z zaznaczaniem pojedynczym lub grupowym (**Zaznacz wszystkie / Odznacz**),
- kolumny: **IP**, **Nazwa hosta** (rozwiązywana asynchronicznie przez `Dns.GetHostEntryAsync`), **MAC**, **Otwarte porty** oraz wykryty typ systemu/urządzenia (`ROUTER`, `PROXMOX`, `DEBIAN`, `UBUNTU`, `WINDOWS`, `LINUX`),
- **rozpoznawanie producenta po prefiksie MAC (OUI)** oraz **detekcja portu Winbox `8291`**, dzięki czemu routery MikroTik (`64:D1:54` i pokrewne) oraz serwery HP/HPE, Dell, Fujitsu, Intel, Raspberry Pi, Synology, QNAP czy Ubiquiti są identyfikowane od razu po skanie,
- jedno kliknięcie **„Dodaj zaznaczone”** zapisuje wybrane hosty do konfiguracji bez ręcznego przeklikiwania każdego adresu IP.

## 3. Dokładny pomiar pingu (`<1 ms`) i stany Online / Offline

W szybkiej sieci gigabitowej `PingReply.RoundtripTime` często zwracało `0`, co wyglądało jak brak pomiaru albo myliło się z hostem offline. Teraz czas odpowiedzi mierzymy dodatkowo za pomocą `Stopwatch` wokół `SendPingAsync` przy jednoczesnej weryfikacji `IPStatus.Success` oraz zgodności adresu odpowiedzi (`reply.Address.Equals(targetIp)`):

- odpowiedź poniżej 1 ms wyświetla się czytelnie jako **`<1 ms`**,
- urządzenia niedostępne mają status **`Offline`** oraz wartość **`—`**, a nie `0 ms`.

## 4. Terminal SSH z ochroną przed ANSI i przyciskiem Windows Terminal

Wbudowana konsola SSH została zabezpieczona przed zniekształceniem wyjścia przez sekwencje sterujące:

- filtrowanie sekwencji ANSI oraz blokada interaktywnych programów pełnoekranowych (`nano`, `vim`, `htop`, `less`, `top`) z czytelnym komunikatem zamiast zawieszenia strumienia,
- obsługa historii poleceń strzałkami `Up` / `Down` oraz przerywania `Ctrl+C`,
- dedykowany przycisk **„Otwórz w Windows Terminal”**, gdy zadanie wymaga pełnej sesji TTY.

## 5. Synchronizacja z Androidem i Wake-on-LAN

Aplikacja mobilna **v1.1.3** i API na PC zostały ze sobą w pełni wyrównane:

- wybudzanie **Wake-on-LAN** działa zarówno z kafelka hosta i widoku terminala na PC, jak i zdalnie z telefonu (przycisk **„Obudź (WoL)”** z możliwością przekazania zapisanego na telefonie adresu MAC przez `POST /api/v1/hosts/{id}/wol`),
- w widoku hosta w aplikacji mobilnej dostępna jest wygodna edycja urządzenia i przypisanie adresu MAC (**„Dodaj adres MAC (dla Wake-on-LAN)”** / **„Edytuj urządzenie / MAC”**) z zachowaniem stanu formularza przy obrocie ekranu,
- opóźnienia na kartach hostów w telefonie stosują tę samą konwencję `<1 ms` i `—`.

## Pobierz najnowsze wydania

- **Windows (PC):** [Homelab Control Center v1.6.2 (GitHub Releases)](https://github.com/DevLabStudy/HomelabControlCenter/releases/tag/v1.6.2)
- **Android (Mobile):** [Homelab Control Center Mobile v1.1.3 (GitHub Releases)](https://github.com/DevLabStudy/HomelabControlCenterMobile/releases/tag/v1.1.3)
