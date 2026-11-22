---
layout: post
title: "Aktualizacja ekosystemu DevLabStudy: modernizacja klastra homelab, nowe wersje narzędzi Rust i roadmapa na 2027 rok"
category: homelab
---

Końcówka listopada 2026 roku przynosi kluczowy etap w rozwoju warsztatu technologicznego **DevLabStudy**. W ostatnich tygodniach połączyłem intensywne prace nad architekturą fizyczną środowiska (nowe przełączniki, segmentacja sieciowa 802.1Q oraz optymalizacja węzłów w szafach RACK) z gruntownym odświeżeniem zaplecza programistycznego — od narzędzi CLI tworzonych w języku Rust, aż po architekturę samego portalu.

W tym wpisie podsumowuję najważniejsze zmiany sprzętowe, postępy w rozwoju projektów open source oraz przedstawiam kierunki rozwoju ekosystemu na nadchodzący 2027 rok.

---

## 1. Infrastruktura sieciowa i węzły Proxmox VE

W ramach modernizacji labu centralnym punktem zarządzania ruchem stał się router **MikroTik hEX gr3**, na którym wdrożyliśmy pełną segmentację z wykorzystaniem *Bridge VLAN Filtering*. 

Ruch został rozdzielony na dedykowane strefy:
* **VLAN 10 (Management):** Izolowany segment dla interfejsów IPMI/iLO, paneli Proxmox VE, przełączników Lanberg i bramy sieciowej.
* **VLAN 20 (Produkcja domowa):** Usługi stałe, serwer DNS (Pi-hole + Unbound w kontenerze LXC) oraz współdzielona pamięć dyskowa.
* **VLAN 30 (DevLab Sandbox):** Poligon testowy dla niestabilnych obrazów, testów podatności oraz zautomatyzowanych procesów budowania.

Dzięki przejściu na węzeł *VLAN-aware Linux Bridge* w Proxmox VE możemy teraz przypinać maszyny wirtualne i kontenery LXC do konkretnych stref sieciowych w czasie rzeczywistym, bez konieczności rekonfiguracji fizycznych łączy czy restartu usług sieciowych.

---

## 2. Narzędzia programistyczne w Rust: DiskScript i Pulse Lang

Równolegle z pracami nad szafą RACK postępują prace nad zestawem autorskich narzędzi wiersza poleceń:

1. **DiskScript (Rust Storage CLI):**
   * Dodano bezpieczny tryb analizy SMART oraz odczytu parametrów NVMe i dysków SAS/SATA bez ryzyka przypadkowego nadpisania tablicy partycji.
   * Zoptymalizowano parsowanie wyjścia `lsblk` i `udev`, co skróciło czas inicjalizacji narzędzia w środowiskach minimalistycznych (Debian Minimal / Alpine).

2. **Pulse Lang (DSL & Rule Engine):**
   * Ukończono pierwszy etap specyfikacji parsera gramatyki reguł dla automatycznego porządkowania i kategoryzacji plików binarnych oraz zrzutów logów.
   * Silnik został przepisany na modularną architekturę z zerowym kosztem alokacji (Zero-Cost Abstractions), co zapewnia wysoką przepustowość przy przetwarzaniu dużych strumieni danych telemetrycznych.

3. **dinstall (Debian Quick Setup):**
   * Zaktualizowano pakiety instalacyjne dla nowszych wydań Debiana oraz usprawniono automatyczne wdrażanie kontenerów serwisowych.

---

## 3. Odświeżenie platformy DevLabStudy i interaktywnego huba

Portal **DevLabStudy.ovh** przeszedł kompleksowy lifting techniczny i wizualny:
* **Modernizacja szablonu bazowego:** Uporządkowano hierarchię semantyczną HTML5, wprowadzono wsparcie dla dostępności (a11y) oraz usprawniono nawigację mobilną.
* **Licznik subskrypcji kanału YouTube:** Wdrożono nowy, hybrydowy mechanizm prezentacji społeczności — ze stabilną wartością bazową **44+** oraz automatyczną synchronizacją w tle przez bezpieczny endpoint i cache w `localStorage`.
* **Wydajność i animacje:** Animacje przewijania zostały oparte na natywnym `IntersectionObserver` z akceleracją sprzętową na właściwościach `transform` i `opacity`, zapewniając płynność 60/120 FPS oraz pełne poszanowanie reguły `prefers-reduced-motion`.
* **Rozszerzenie bazy wiedzy:** Do katalogu poradników dołączył kompletny przewodnik po konfiguracji trunkingu VLAN między Proxmoxem a MikroTikiem.

---

## 4. Plany i cele na początek 2027 roku

W kolejnych miesiącach skupimy się na:
* Publikacji pierwszych publicznych kompilacji `DiskScript` na platformie crates.io oraz w repozytoriach APT.
* Przygotowaniu serii materiałów wideo dokumentujących instalację i okablowanie szafy RACK Lanberg oraz wdrożenie zasilania awaryjnego UPS.
* Rozpoczęciu testów nowego sprzętu sieciowego 10GbE SFP+ w labie w ramach współpracy z partnerami technologicznymi.

Dziękuję wszystkim partnerom, sponsorom na Patreon i Buy Me a Coffee oraz czytelnikom za ciągłe wsparcie rozwoju warsztatu DevLabStudy!
