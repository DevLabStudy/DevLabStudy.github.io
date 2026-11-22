---
layout: poradnik
title: "Jak skonfigurować VLAN Trunking w Proxmox VE i zintegrować z routerem MikroTik?"
description: "Praktyczny przewodnik krok po kroku: konfiguracja Linux Bridge z obsługą VLAN-aware w Proxmox VE, konfiguracja portów trunk i access na routerze MikroTik (RouterOS) oraz bezpieczna izolacja maszyn wirtualnych i kontenerów LXC."
date: 2026-11-22
category: "PROXMOX"
tags: [proxmox, proxmox-ve, mikrotik, routeros, vlan, trunking, homelab, sieci, linux]
---

> **Chcesz bezpiecznie odizolować kontenery testowe, środowisko produkcyjne i urządzenia IoT w swoim domowym klastrze Proxmox VE bez konieczności prowadzenia osobnych kabli sieciowych dla każdej podsieci?** W tym poradniku skonfigurujemy mechanizm **VLAN Trunking (802.1Q)** pomiędzy routerem **MikroTik RouterOS** (np. hEX gr3 / RB4011) a hiperwizorem **Proxmox Virtual Environment** z wykorzystaniem interfejsu *VLAN-aware Linux Bridge*.

---

## 1. Założenia architektury i podział na strefy (VLAN)

W nowoczesnym środowisku homelab jedna fizyczna karta sieciowa w węźle Proxmox VE (np. `enp3s0` lub `eth0`) może przesyłać ruch dla wielu odseparowanych podsieci logicznych dzięki tagowaniu 802.1Q.

W naszym laboratorium definiujemy 3 główne strefy sieciowe:

| VLAN ID | Nazwa strefy | Przeznaczenie | Podsieć | Brama (MikroTik) |
| :--- | :--- | :--- | :--- | :--- |
| **VLAN 10** | `VLAN-MGMT` | Zarządzanie węzłem PVE, przełącznikami i routerem | `10.10.10.0/24` | `10.10.10.1` |
| **VLAN 20** | `VLAN-PROD` | Usługi stałe (DNS, Vaultwarden, bazy danych, NAS) | `10.10.20.0/24` | `10.10.20.1` |
| **VLAN 30** | `VLAN-LAB` | Izolowane maszyny wirtualne, środowiska deweloperskie i testy | `10.10.30.0/24` | `10.10.30.1` |

Ruch z routera MikroTik wyprowadzamy jednym portem fizycznym skonfigurowanym jako **Trunk** (przesyłającym tagowane ramki VLAN 10, 20 i 30) do portu karty sieciowej serwera Proxmox.

---

## 2. Krok 1: Konfiguracja VLAN Trunking na routerze MikroTik (RouterOS v7)

W systemie RouterOS v7 standardem jest konfiguracja oparta na sprzętowym przełączaniu mostka (*Bridge VLAN Filtering*).

### A. Utworzenie interfejsów VLAN dla bram domyślnych

Zaloguj się przez Winbox lub terminal SSH i utwórz wirtualne interfejsy VLAN przypisane do głównego mostka `bridge-lan`:

```routeros
# Tworzenie interfejsów VLAN w RouterOS
/interface vlan
add name=vlan10-mgmt vlan-id=10 interface=bridge-lan
add name=vlan20-prod vlan-id=20 interface=bridge-lan
add name=vlan30-lab  vlan-id=30 interface=bridge-lan

# Przypisanie adresacji IP bram domyślnych
/ip address
add address=10.10.10.1/24 interface=vlan10-mgmt comment="Brama Management"
add address=10.10.20.1/24 interface=vlan20-prod comment="Brama Produkcja"
add address=10.10.30.1/24 interface=vlan30-lab  comment="Brama DevLab"
```

### B. Konfiguracja pul adresów i serwera DHCP

Aby maszyny w poszczególnych VLAN-ach automatycznie otrzymywały adresację, skonfiguruj pule oraz instancje DHCP:

```routeros
# Pula i serwer DHCP dla VLAN 20 (Produkcja)
/ip pool add name=pool-vlan20 ranges=10.10.20.50-10.10.20.200
/ip dhcp-server add name=dhcp-vlan20 interface=vlan20-prod address-pool=pool-vlan20 disabled=no
/ip dhcp-server network add address=10.10.20.0/24 gateway=10.10.20.1 dns-server=10.10.20.1

# Pula i serwer DHCP dla VLAN 30 (Lab)
/ip pool add name=pool-vlan30 ranges=10.10.30.50-10.10.30.200
/ip dhcp-server add name=dhcp-vlan30 interface=vlan30-lab address-pool=pool-vlan30 disabled=no
/ip dhcp-server network add address=10.10.30.0/24 gateway=10.10.30.1 dns-server=1.1.1.1,8.8.8.8
```

### C. Zezwolenie na tagowanie na porcie mostka (Trunk)

Załóżmy, że węzeł Proxmox VE podłączony jest do portu `ether2`:

```routeros
# Dodanie reguł VLAN do tabeli mostka
/interface bridge vlan
add bridge=bridge-lan tagged=bridge-lan,ether2 vlan-ids=10,20,30

# Włączenie filtrowania VLAN na mostku (Uwaga: upewnij się o dostępie przez port serwisowy lub Safe Mode)
/interface bridge set bridge-lan vlan-filtering=yes
```

---

## 3. Krok 2: Konfiguracja Proxmox VE jako VLAN-Aware Bridge

Najwygodniejszym i najbardziej elastycznym podejściem w Proxmox VE jest aktywacja flagi **VLAN aware** na głównym mostku `vmbr0`. Pozwala to na dynamiczne przypisywanie VLAN Tag bezpośrednio w konfiguracji każdej maszyny wirtualnej (KVM/QEMU) lub kontenera LXC, bez konieczności restartowania usług sieciowych węzła.

### Edycja pliku `/etc/network/interfaces`

Zaloguj się na węzeł Proxmox przez konsolę lub SSH i otwórz plik konfiguracyjny sieci:

```bash
nano /etc/network/interfaces
```

Wprowadź poniższy szablon (dostosowując nazwę fizycznego interfejsu, np. `enp3s0`):

```text
auto lo
iface lo inet loopback

# Fizyczna karta sieciowa wpięta w trunk MikroTika
iface enp3s0 inet manual

# Główny mostek wirtualizacji z obsługą tagów VLAN
auto vmbr0
iface vmbr0 inet manual
	bridge-ports enp3s0
	bridge-stp off
	bridge-fd 0
	bridge-vlan-aware yes
	bridge-vids 2-4094

# Wirtualny interfejs zarządzania Proxmoxem w VLAN 10
auto vmbr0.10
iface vmbr0.10 inet static
	address 10.10.10.15/24
	gateway 10.10.10.1
	dns-nameservers 10.10.10.1 1.1.1.1
```

Zastosuj nową konfigurację bez restartowania całego serwera za pomocą polecenia `ifreload`:

```bash
ifreload -a
```

Sprawdź status interfejsów i poprawność routingu:

```bash
ip addr show vmbr0.10
ip route show
ping -c 3 10.10.10.1
```

---

## 4. Krok 3: Przypisywanie maszyn VM i kontenerów LXC do właściwych VLAN-ów

Gdy mostek `vmbr0` działa w trybie *VLAN-aware*, przypisanie maszyny do konkretnej podsieci jest natychmiastowe:

1. **W panelu webowym Proxmox VE (GUI):**
   - Wybierz maszynę wirtualną lub kontener LXC.
   - Przejdź do zakładki **Hardware** (dla VM) lub **Network** (dla LXC).
   - Kliknij dwukrotnie na interfejs sieciowy `net0`.
   - W polu **VLAN Tag** wpisz żądany identyfikator (np. `20` dla usług produkcyjnych lub `30` dla środowiska testowego).
   - Kliknij **OK**. Zmiana wchodzi w życie natychmiast.

2. **Z poziomu wiersza poleceń CLI (dla automatyzacji):**
   ```bash
   # Przypisanie maszyny VM o ID 102 do VLAN 20
   qm set 102 --net0 virtio,bridge=vmbr0,tag=20

   # Przypisanie kontenera LXC o ID 205 do VLAN 30
   pct set 205 --net0 name=eth0,bridge=vmbr0,tag=30,ip=dhcp
   ```

---

## 5. Krok 4: Weryfikacja izolacji i reguły zapory ogniowej (Firewall)

Sama segmentacja VLAN dzieli sieć na warstwie L2. Ponieważ router MikroTik domyślnie routuje ruch pomiędzy swoimi interfejsami (Inter-VLAN Routing), kluczowe jest zdefiniowanie reguł w Firewallu:

```routeros
# Zezwolenie na ruch ustanowiony i powiązany (Established, Related)
/ip firewall filter
add chain=forward action=accept connection-state=established,related comment="Accept established,related"

# Zezwolenie maszynom z VLAN 20 i 30 na dostęp do Internetu przez WAN (np. ether1)
add chain=forward action=accept in-interface-list=LAN out-interface=ether1-wan comment="Allow LAN to WAN"

# Blokada ruchu z VLAN 30 (Lab) do sieci produkcyjnej VLAN 20 oraz Management VLAN 10
add chain=forward action=drop in-interface=vlan30-lab out-interface=vlan10-mgmt comment="Isolate LAB from MGMT"
add chain=forward action=drop in-interface=vlan30-lab out-interface=vlan20-prod comment="Isolate LAB from PROD"
```

### Test łączności:
Uruchom kontener testowy w VLAN 30 i wykonaj testy:
```bash
# Sprawdzenie pobranego adresu IP (powinien być z puli 10.10.30.X)
ip a

# Test wyjścia na świat (powinien działać)
ping -c 2 1.1.1.1

# Test próby dostępu do sieci produkcyjnej (powinien być zablokowany przez MikroTika)
ping -c 2 10.10.20.15
```

---

## 6. Podsumowanie

Dzięki połączeniu **MikroTik RouterOS v7 Bridge VLAN Filtering** z mechanizmem **Proxmox VE VLAN-aware Bridge** zyskujesz elastyczne środowisko homelab klasy enterprise. Możesz w kilka sekund tworzyć nowe maszyny wirtualne, bezpiecznie testować niezaufane oprogramowanie w VLAN 30, zachowując jednocześnie pełne bezpieczeństwo danych w sieci domowej i produkcyjnej.
