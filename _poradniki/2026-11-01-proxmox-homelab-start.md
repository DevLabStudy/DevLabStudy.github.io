---
layout: poradnik
title: "Jak postawić Proxmox VE na starym sprzęcie i skonfigurować pierwszy kontener?"
description: "Kompletny przewodnik po domowej wirtualizacji. Daj drugie życie starym terminalom i laptopom, budując stabilny homelab od zera."
date: 2026-11-01
category: "PROXMOX"
tags: [homelab, linux, lxc, proxmox, proxmox-ve, terminal, virtualizacja]
pdf_url: "/assets/downloads/pdfs/proxmox-homelab-guide.pdf"
audio: "/nagrania_glosowe/poradniki/2026-11-01-proxmox-homelab-start/audio/lektor.mp3"
---

> **Zastanawiasz się, co zrobić ze starym laptopem lub używanym terminalem biurowym, który tylko kurzy się w szafie?** Zamiast go wyrzucać lub trzymać bezużytycznie, możesz przekształcić go w potężne, domowe laboratorium serwerowe! W tym poradniku dowiesz się, jak krok po kroku zainstalować profesjonalny hiperwizor Proxmox VE, zarządzać zasobami sprzętowymi i uruchomić swoją pierwszą wirtualną usługę w izolowanym kontenerze.

---

## 1. Wstęp do wirtualizacji w domowym laboratorium

Posiadanie własnego serwera w domu nie wymaga zakupu drogich, prądożernych maszyn rackowych. Stary terminal (np. Fujitsu Futro S520) czy leciwy laptop z procesorem wspierającym wirtualizację (Intel VT-x / AMD-V) w zupełności wystarczą, aby uruchomić stabilny hiperwizor.

W tym poradniku przejdziemy przez cały proces instalacji **Proxmox VE** oraz uruchomienia pierwszego lekkiego kontenera LXC z aplikacją.

---

## 2. Przygotowanie nośnika instalacyjnego

1. Pobierz oficjalny obraz ISO **Proxmox Virtual Environment** ze strony producenta.
2. Przygotuj pendrive instalacyjny za pomocą programu takiego jak **Rufus** (na Windowsie) lub narzędzia `dd` (na Linuksie/Chromebooku):
   ```bash
   sudo dd if=proxmox-ve.iso of=/dev/sdX bs=4M status=progress && sync