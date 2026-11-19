---
layout: poradnik
title: "Jak szybko skonfigurować serwer DHCP na routerze Cisco IOS w Packet Tracerze?"
description: "Praktyczny poradnik krok po kroku: konfiguracja interfejsu routera, utworzenie puli DHCP (test2) dla sieci 10.0.0.0/24 oraz weryfikacja pobrania adresu IP na PC1 w Cisco Packet Tracer."
date: 2026-11-19
category: "CISCO"
tags: [cisco, cisco-ios, dhcp, packet-tracer, sieci, inf02]
pdf_url: "/assets/downloads/pdfs/2026-11-19_Poradnik_DHCP_Cisco_IOS.pdf"
---

> **Chcesz szybko uruchomić serwer DHCP na routerze Cisco IOS i sprawdzić, czy komputer w sieci lokalnej automatycznie pobiera adres IP, maskę, bramę i DNS?** Ten poradnik pokazuje konfigurację na konkretnej topologii w Cisco Packet Tracer z pulą `test2` w sieci `10.0.0.0/24`.

---

## 1. Topologia i założenia sieciowe

W tej topologii ruch z komputera klienckiego **PC1** (`PC-PT`) przechodzi przez przełączniki **Switch1** (`2960-24TT`) oraz **Switch0** (`2960-24TT`) do routera **Router0** (`PT8200`), gdzie uruchamiamy serwer DHCP.

![Układ sieci w Cisco Packet Tracer](/assets/images/dhcp-uklad.webp)

Założenia adresacji dla sieci lokalnej:
* **Sieć i maska:** `10.0.0.0` z maską `255.255.255.0` (`/24`)
* **Adres interfejsu routera / brama domyślna (`default-router`):** `10.0.0.1`
* **Serwer DNS (`dns-server`):** `10.0.0.1`
* **Nazwa puli DHCP:** `test2`
* **Przykładowy adres przydzielony klientowi (`PC1`):** `10.0.0.2`

---

## 2. Konfiguracja adresu IP na interfejsie routera

Zanim serwer DHCP zacznie rozdawać adresy w podsieci, skonfiguruj adres IP i maskę na interfejsie routera pełniącym rolę bramy domyślnej (w trybie konfiguracji interfejsu):

```cisco
enable
configure terminal
interface <interfejs_routera>
 ip address 10.0.0.1 255.255.255.0
 no shutdown
```

![Nadanie adresu IP na interfejsie routera](/assets/images/adres-dhcp.webp)

---

## 3. Utworzenie i konfiguracja puli DHCP (`test2`)

Przejdź do konfiguracji globalnej routera, utwórz pulę o nazwie `test2` i zdefiniuj w niej podstawowe parametry dzierżawy:

1. **Utworzenie puli DHCP:**

```cisco
ip dhcp pool test2
```

![Tworzenie puli DHCP test2](/assets/images/dhcp-pool.webp)

2. **Określenie podsieci i maski (`network`):**

```cisco
network 10.0.0.0 255.255.255.0
```

![Komenda network w puli DHCP](/assets/images/dhcp-network.webp)

3. **Ustawienie bramy domyślnej (`default-router`):**

```cisco
default-router 10.0.0.1
```

![Komenda default-router w puli DHCP](/assets/images/dhcp-router.webp)

4. **Wskazanie serwera DNS (`dns-server`):**

```cisco
dns-server 10.0.0.1
```

![Komenda dns-server w puli DHCP](/assets/images/dhcp-dns.webp)

> W standardowym Cisco IOS w trybie `dhcp-config` poprawną komendą jest `dns-server <IP>` — uważaj, aby nie pomylić jej z zapisem `default-dns`.

---

## 4. Pobranie adresu DHCP na komputerze PC1 i weryfikacja

Na komputerze **PC1** wejdź w ustawienia karty sieciowej (`FastEthernet0` -> zakładka **IP Configuration** / **Gateway/DNS IPv4**) i zaznacz opcję **DHCP**.

![Zakładka Gateway/DNS IPv4 z wybranym DHCP](/assets/images/dhcp-wynik-pc.webp)

Po chwili komputer powinien automatycznie pobrać pełną konfigurację sieciową z routera (`10.0.0.2`, maska `255.255.255.0`, brama `10.0.0.1` oraz DNS `10.0.0.1`).

![Pobrane ustawienia IPv4 przez DHCP na PC1](/assets/images/dhcp-wynik-pc-2.webp)

Dla pełnej pewności na routerze możesz dodatkowo zweryfikować dzierżawę i pule poleceniami:

```cisco
show ip dhcp pool
show ip dhcp binding
```
````[cite: 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]