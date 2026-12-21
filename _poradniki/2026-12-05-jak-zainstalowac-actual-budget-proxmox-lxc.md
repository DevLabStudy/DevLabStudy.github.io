---
layout: poradnik
title: "Jak zainstalować i skonfigurować Actual Budget na własnym serwerze (Proxmox LXC + Docker)?"
description: "Przejmij pełną kontrolę nad domowym budżetem. Postaw lekki i szybki serwer finansowy Actual Budget w kontenerze LXC na Debianie 12 bez chmury i abonamentów."
date: 2026-12-05
category: "Finanse i Homelab"
tags: [actual-budget, docker, finanse, homelab, lxc, proxmox, self-hosted]
pdf_url: "/assets/downloads/pdfs/actual-budget.pdf"
audio: "/nagrania_glosowe/poradniki/2026-12-05-jak-zainstalowac-actual-budget-proxmox-lxc/audio/lektor.mp3"
---

> **Szukasz nowoczesnego, szybkiego i w 100% prywatnego narzędzia do zarządzania budżetem, które zastąpi rozbudowane arkusze Excela?** W tym poradniku postawisz własny serwer **Actual Budget** na kontenerze LXC (Debian 12) z wykorzystaniem Dockera oraz rozwiążesz problem wymaganego połączenia HTTPS (`SharedArrayBuffer`) w sieci lokalnej — bez wystawiania usługi na publiczną domenę.

---

## Czym jest Actual Budget i dlaczego warto?

**Actual Budget** to otwartoźródłowa aplikacja do zarządzania finansami osobistymi oparta na architekturze *local-first*. Oznacza to, że interfejs działa błyskawicznie w pamięci przeglądarki, a Twój serwer odpowiada za bezpieczną synchronizację między urządzeniami oraz kopie zapasowe.

### Główne zalety w porównaniu do arkuszy kalkulacyjnych:
* **Budżetowanie kopertowe i kategorie:** Dokładnie widzisz, ile realnych środków masz do rozdysponowania w danym miesiącu.
* **Niski narzut sprzętowy:** W przeciwieństwie do cięższych systemów (np. Firefly III), Actual działa jako pojedynczy, lekki kontener bez konieczności utrzymywania osobnej bazy danych.
* **Prywatność i E2EE:** Dane zostają wyłącznie na Twoim dysku, a dodatkowo możesz włączyć szyfrowanie *end-to-end* (E2EE).

---

## Krok 1: Utworzenie kontenera LXC w Proxmox VE

1. Zaloguj się do panelu **Proxmox VE** i kliknij **Create CT**.
2. Wybierz szablon systemu **Debian 12 (`bookworm`)**.
3. Nadaj nazwę hosta (np. `actual-budget`) i ustaw hasło administratora (`root`).
4. Przydziel zasoby:
   * **CPU:** 1–2 vCPU
   * **RAM:** 1024–2048 MB
   * **Dysk:** 8–16 GB
5. W zakładce **Network** skonfiguruj adresację zgodną ze swoją siecią lokalną (przykład dla podsieci `10.0.0.0/16` z bramą `10.0.0.1`):
   * **IPv4/CIDR:** `10.0.0.50/16`
   * **Gateway (IPv4):** `10.0.0.1`
6. W zakładce **DNS** wpisz ręcznie serwery DNS (np. `1.1.1.1` oraz `9.9.9.9`), aby kontener miał poprawny dostęp do repozytoriów od pierwszego uruchomienia.
7. Przed uruchomieniem przejdź do **Options -> Features** i zaznacz opcję **Nesting** (jest wymagana do poprawnego działania Dockera wewnątrz kontenera LXC).
8. Uruchom kontener i otwórz jego konsolę (**Console**).

---

## Krok 2: Weryfikacja sieci i instalacja Dockera

Po zalogowaniu się do konsoli kontenera upewnij się, że działa sieć oraz rozwiązywanie nazw DNS:

```bash
ping -c 2 10.0.0.1
ping -c 2 deb.debian.org
```

Następnie zaktualizuj system i zainstaluj oficjalny pakiet **Docker Engine** wraz z wtyczką **Docker Compose**:

```bash
apt-get update && apt-get upgrade -y
apt-get install -y ca-certificates curl gnupg

install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  tee /etc/apt/sources.list.d/docker.list > /dev/null

apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Sprawdź poprawność instalacji:

```bash
docker --version
docker compose version
```

---

## Krok 3: Uruchomienie serwera Actual Budget

Utwórz katalog roboczy aplikacji wraz z podkatalogiem `/data`, w którym będą przechowywane Twoje pliki budżetu:

```bash
mkdir -p /opt/actual/data
cd /opt/actual
```

Utwórz plik konfiguracyjny `docker-compose.yml`:

```bash
cat <<'EOF' > /opt/actual/docker-compose.yml
services:
  actual-server:
    image: docker.io/actualbudget/actual-server:latest
    container_name: actual-server
    ports:
      - "5006:5006"
    volumes:
      - ./data:/data
    environment:
      - TZ=Europe/Warsaw
    restart: unless-stopped
EOF
```

Uruchom kontener w tle:

```bash
docker compose up -d
```

Sprawdź, czy usługa działa poprawnie (`STATUS: Up`):

```bash
docker compose ps
```

---

## Krok 4: Rozwiązanie błędu `SharedArrayBuffer` (lokalny HTTPS bez domeny)

Podczas otwierania adresu `http://10.0.0.50:5006` z innego komputera w sieci lokalnej przeglądarka wyświetli komunikat **„Błąd krytyczny: Actual wymaga dostępu do SharedArrayBuffer”**. Wynika to z zabezpieczeń nowoczesnych przeglądarek, które wymagają szyfrowanego połączenia **HTTPS** dla funkcji izolacji pamięci.

Aby uruchomić HTTPS wyłącznie w sieci lokalnej (bez wykupywania czy wystawiania własnej domeny):

1. Na komputerze, z którego korzystasz z przeglądarki, wygeneruj zaufany lokalny certyfikat dla adresu IP kontenera (`10.0.0.50`) przy pomocy narzędzia **`mkcert`**:
   ```bash
   mkcert -install
   mkcert 10.0.0.50
   ```
2. Prześlij wygenerowane pliki `10.0.0.50.pem` oraz `10.0.0.50-key.pem` do katalogu `/opt/actual/certs` na serwerze LXC i dodaj w `docker-compose.yml` zmienne środowiskowe wskazujące na certyfikat (lub postaw lokalne proxy TLS na porcie `5443` przekierowujące na `5006`).
3. Otwórz w przeglądarce adres z przedrostkiem **`https://`** (np. `https://10.0.0.50:5443`).
4. Ustaw hasło administratora serwera Actual Budget i utwórz swój pierwszy plik budżetu.

---

## Krok 5: Aktualizacje i kopie zapasowe

* **Aktualizacja aplikacji do najnowszej wersji:**
  ```bash
  cd /opt/actual
  docker compose pull
  docker compose up -d
  ```
* **Kopia zapasowa (Backup):** Regularnie twórz snapshoty kontenera LXC w Proxmoxie oraz kopiuj zawartość katalogu `/opt/actual/data` na zewnętrzny dysk lub udział sieciowy.