---
layout: update
title: "Homelab Control Center v1.6.2 i Mobile v1.1.3"
date: 2026-12-29
version: "1.6.2 / 1.1.3"
description: "Przebudowa motywu Terminal Slate w obu aplikacjach, okno ScanResultsWindow z rozpoznawaniem MAC OUI i portu Winbox 8291, pomiar pingu <1 ms, ulepszony terminal SSH oraz synchronizacja Wake-on-LAN z Androidem."
---

Opublikowaliśmy nowe wydania aplikacji zarządzających laboratorium domowym: **Homelab Control Center v1.6.2** (Windows) oraz **Homelab Control Center Mobile v1.1.3** (Android).

### Najważniejsze zmiany

- **PC `v1.6.2`:** pełny motyw **Terminal Slate** (`#0A0B0E` / `#111318` / `#222938` / `#3898B8`), nowe okno `ScanResultsWindow` zastępujące systemowy `MessageBox`, rozpoznawanie vendorów po MAC OUI i portu Winbox `8291`, pomiar pingu przez `Stopwatch` (`<1 ms` / `—`), poprawione marginesy w Ustawieniach i Logach oraz pełniejsza integracja WoL i terminala SSH.
- **Mobile `v1.1.3` (`versionCode 10`):** spójna paleta **Terminal Slate**, płynne przejścia nawigacji `fadeIn` / `fadeOut`, formatowanie opóźnień `<1 ms` / `—`, ulepszony dialog edycji urządzenia i adresu MAC dla **Wake-on-LAN** oraz stabilniejsza obsługa obrotu ekranu.

### Linki

- [Release PC: Homelab Control Center v1.6.2 (GitHub)](https://github.com/DevLabStudy/HomelabControlCenter/releases/tag/v1.6.2)
- [Release Mobile: Homelab Control Center Mobile v1.1.3 (GitHub)](https://github.com/DevLabStudy/HomelabControlCenterMobile/releases/tag/v1.1.3)
- [Pełny opis zmian na blogu: Terminal Slate, skaner LAN /24 i SSH/WoL](/blog/2026/12/29/homelab-control-center-v1-6-2-terminal-slate/)
