---
layout: poradnik
title: "Jak szybko skonfigurować serwer DHCP na routerze Cisco IOS w Packet Tracerze?"
description: "Praktyczny poradnik krok po kroku: konfiguracja interfejsu routera, utworzenie puli DHCP (test2) dla sieci 10.0.0.0/24 oraz weryfikacja pobrania adresu IP na PC1 w Cisco Packet Tracer."
date: 2026-11-19
category: "CISCO"
tags: [cisco, cisco-ios, dhcp, inf02, packet-tracer, sieci]
pdf_url: "/assets/downloads/pdfs/2026-11-19_Poradnik_DHCP_Cisco_IOS.pdf"
audio: "/nagrania_glosowe/poradniki/2026-11-19_Poradnik_DHCP_Cisco_IOS/audio/lektor.mp3"
---

> **Chcesz szybko uruchomić serwer DHCP na routerze Cisco IOS i sprawdzić, czy komputer w sieci lokalnej automatycznie pobiera adres IP, maskę, bramę oraz DNS?** Poniższy poradnik przeprowadzi Cię przez kompletną konfigurację na topologii w Cisco Packet Tracer z pulą `test2` dla sieci `10.0.0.0/24`.

---

## 1. Topologia i założenia sieciowe

W prezentowanym laboratorium ruch z komputera klienckiego **PC1** (`PC-PT`) przechodzi przez przełączniki **Switch1** (`2960-24TT`) oraz **Switch0** (`2960-24TT`) do routera **Router0** (`PT8200`), który pełni funkcję serwera DHCP.

![Układ sieci w Cisco Packet Tracer](/assets/images/dhcp-uklad.webp)

Założenia adresacji dla sieci lokalnej:
- **Sieć i maska:** `10.0.0.0` z maską `255.255.255.0` (`/24`)
- **Adres interfejsu routera / brama domyślna (`default-router`):** `10.0.0.1`
- **Serwer DNS (`dns-server`):** `10.0.0.1`
- **Adres wykluczony z puli (`excluded-address`):** `10.0.0.1`
- **Nazwa puli DHCP:** `test2`
- **Przykładowy adres przydzielony klientowi (`PC1`):** `10.0.0.2`

---

## 2. Konfiguracja adresu IP na interfejsie routera

Zanim serwer DHCP zacznie przydzielać adresy w podsieci, skonfiguruj adresację oraz podnieś (`no shutdown`) interfejs routera pełniący rolę bramy domyślnej:

```cisco
enable
configure terminal
interface <interfejs_routera>
 ip address 10.0.0.1 255.255.255.0
 no shutdown
 exit
```

![Nadanie adresu IP na interfejsie routera](/assets/images/adres-dhcp.webp)

---

## 3. Utworzenie i konfiguracja puli DHCP (`test2`)

W trybie konfiguracji globalnej wyklucz adres bramy (aby uniknąć konfliktu IP w sieci), utwórz pulę `test2` i zdefiniuj parametry dzierżawy:

1. **Wykluczenie adresu routera z puli DHCP:**

```cisco
ip dhcp excluded-address 10.0.0.1
```

2. **Utworzenie puli DHCP:**

```cisco
ip dhcp pool test2
```

![Tworzenie puli DHCP test2](/assets/images/dhcp-pool.webp)

3. **Określenie podsieci i maski (`network`):**

```cisco
network 10.0.0.0 255.255.255.0
```

![Komenda network w puli DHCP](/assets/images/dhcp-network.webp)

4. **Ustawienie bramy domyślnej (`default-router`):**

```cisco
default-router 10.0.0.1
```

![Komenda default-router w puli DHCP](/assets/images/dhcp-router.webp)

5. **Wskazanie serwera DNS (`dns-server`):**

```cisco
dns-server 10.0.0.1
```

![Komenda dns-server w puli DHCP](/assets/images/dhcp-dns.webp)

> W standardowym Cisco IOS w trybie `dhcp-config` poprawną komendą jest `dns-server <IP>` — uważaj, aby nie pomylić jej z nieistniejącym poleceniem `default-dns`.

---

## 4. Pobranie adresu DHCP na komputerze PC1 i weryfikacja

Na komputerze **PC1** otwórz ustawienia interfejsu sieciowego (`FastEthernet0` → zakładka **IP Configuration** / **Gateway/DNS IPv4**) i przełącz tryb adresacji ze statycznego na **DHCP**.

![Zakładka Gateway/DNS IPv4 z wybranym DHCP](/assets/images/dhcp-wynik-pc.webp)

Po krótkiej chwili stacja robocza powinna automatycznie otrzymać pełną konfigurację sieciową z routera:
- **Adres IPv4:** `10.0.0.2`
- **Maska podsieci:** `255.255.255.0`
- **Brama domyślna:** `10.0.0.1`
- **Serwer DNS:** `10.0.0.1`

![Pobrane ustawienia IPv4 przez DHCP na PC1](/assets/images/dhcp-wynik-pc-2.webp)

Aby zweryfikować stan puli oraz aktywne dzierżawy bezpośrednio w konsoli CLI routera, wykonaj polecenia diagnostyczne:

```cisco
show ip dhcp pool
show ip dhcp binding
```

---

## 5. Podsumowanie

Prawidłowo działający serwer DHCP w Cisco IOS wymaga spełnienia czterech kluczowych warunków:
1. **Aktywny interfejs routera** z przypisanym adresem IP z danej podsieci (`no shutdown`).
2. **Wykluczenie adresów statycznych** (`ip dhcp excluded-address`), aby uniknąć konfliktów w sieci.
3. **Poprawna konfiguracja puli** (`network`, `default-router`, `dns-server`).
4. **Włączone żądanie DHCP na hoście klienckim** oraz drożna warstwa przełączania (porty w trybie `access` w tym samym VLAN-ie).

Powyższy schemat stanowi gotowy wzorzec zarówno do szybkiego prototypowania sieci w Cisco Packet Tracerze, jak i do zadań praktycznych z kwalifikacji **INF.02**.