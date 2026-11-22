---
layout: update
title: "Status Update: Kompleksowa modernizacja platformy — layout default, licznik YouTube 44+, optymalizacja animacji i nowe artykuły"
date: 2026-11-22
categories: [devlabstudy, update, web, homelab]
---

Wdrożyłem kolejną dużą aktualizację platformy **DevLabStudy**, łączącą usprawnienia architektury frontendowej portalu z publikacją nowej bazy wiedzy o konfiguracji sieciowej klastra.

### Podsumowanie zmian i ulepszeń:

* **Struktura szablonu `default.html` & semantyka HTML5:**
  - Wprowadzono semantyczne znaczniki (`<header class="dock-shell">`, `<main id="main-content">`, `<footer role="contentinfo">`) oraz link szybkiego skoku (*Skip to content*) dla poprawy dostępności (a11y).
  - Uporządkowano i zabezpieczono hierarchię sekcji oraz menu nawigacji na urządzeniach mobilnych i tabletach.
  - Oczyszczono i zunifikowano moduł wielojęzyczności (`assets/js/i18n.js`), eliminując kolizje i rozszerzając wsparcie dla 8 języków.

* **Odświeżenie strony głównej (`index.html`) i licznik subskrypcji:**
  - Zaktualizowano bazową liczbę subskrybentów kanału YouTube do **44+** w konfiguracji i szablonie (natychmiastowy rendering bez opóźnień i migania zera).
  - Wdrożono lekki, bezpieczny skrypt dynamicznego pobierania i płynnego odliczania liczby subskrybentów z cache w `localStorage` (TTL 1h) i fallbackiem na wartość bazową.
  - Dodano dopracowane mikrointerakcje: efekt podświetlenia krawędzi kart na hoverze, wskaźnik live dot oraz płynne przejścia przycisków.

* **Animacje i wydajność:**
  - Przebudowano animacje wejścia sekcji na bazie natywnego `IntersectionObserver` — animacje operują wyłącznie na właściwościach akcelerowanych sprzętowo (`transform`, `opacity`).
  - Dodano pełne wsparcie dla `prefers-reduced-motion: reduce`, co pozwala użytkownikom z ograniczeniami ruchowymi na natychmiastowe wyświetlanie wszystkich elementów.

* **Nowe treści merytoryczne:**
  - Opublikowano obszerny poradnik techniczny: *Jak skonfigurować VLAN Trunking w Proxmox VE i zintegrować z routerem MikroTik?*.
  - Dodano wpis podsumowujący rozwój ekosystemu, modernizację narzędzi w języku Rust (`DiskScript`, `Pulse Lang`) oraz roadmapę na 2027 rok.
