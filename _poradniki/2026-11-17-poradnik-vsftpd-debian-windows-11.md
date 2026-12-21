---
layout: poradnik
title: "Jak skonfigurować bezpieczny serwer FTP (vsftpd) na Debianie i podłączyć go do Windowsa 11?"
description: "Kompleksowy poradnik krok po kroku: instalacja vsftpd, konfiguracja uprawnień chroot, zmiana statycznego IP w sieci wewnętrznej oraz montowanie udziału FTP na Windows 11."
date: 2026-11-17
category: "LINUX"
tags: [chroot, debian, ftp, inf02, linux, sieci, vsftpd, windows-11]
pdf_url: "/assets/downloads/pdfs/2026-11-17_Poradnik_vsftpd_Debian_Windows_11.pdf"
audio: "/nagrania_glosowe/poradniki/2026-11-17-poradnik-vsftpd-debian-windows-11/audio/lektor.mp3"
---

> **Szukasz niezawodnego sposobu na przesyłanie plików między maszyną wirtualną z Linuksem a systemem Windows 11 w sieci wewnętrznej?** Ten poradnik przeprowadzi Cię przez proces stawiania i konfiguracji serwera FTP od zera.

---

## 1. Instalacja serwera vsftpd na Debianie

Na początek zaktualizuj listę pakietów w systemie, a następnie zainstaluj demona `vsftpd` poleceniem:

```bash
sudo apt update && sudo apt install vsftpd
```

![Instalacja pakietu vsftpd](/assets/images/instalacja_vsftpd.webp)

Po zakończeniu procesu instalacji sprawdź stan usługi, aby upewnić się, że działa poprawnie:

```bash
sudo systemctl status vsftpd
```

![Status usługi vsftpd](/assets/images/status_vsftpd.webp)

---

## 2. Konfiguracja bezpieczeństwa i uprawnień

Otwórz plik konfiguracyjny demona FTP w edytorze tekstowym (np. `nano`):

```bash
sudo nano /etc/vsftpd.conf
```

W pliku odszukaj i dostosuj następujące parametry (usuwając znak `#` na początku linii, aby je aktywować):

* Zezwól na lokalne logowanie użytkowników:
```text
local_enable=YES
```
![Parametr local_enable](/assets/images/local_enable.webp)

* Zezwól na zapis na serwerze (żeby móc przesyłać pliki z Windowsa):
```text
write_enable=YES
```
![Parametr write_enable](/assets/images/write_enable.webp)

* Zablokuj użytkowników w ich katalogach domowych (chroot):
```text
chroot_local_user=YES
```
![Parametr chroot_local_user](/assets/images/chroot_local_user.webp)

Zapisz plik skrótem `Ctrl + O`, potwierdź klawiszem `Enter`, a następnie wyjdź za pomocą `Ctrl + X`.

---

## 3. Utworzenie użytkownika FTP

Stwórz dedykowane konto systemowe, za pomocą którego będziesz logować się do serwera FTP:

```bash
sudo adduser ftpuser
```

![Tworzenie nowego użytkownika](/assets/images/nowy_user.webp)

Podaj i potwierdź bezpieczne hasło dla nowego użytkownika.

---

## 4. Konfiguracja sieci wewnętrznej (Statyczne IP)

Po przełączeniu karty sieciowej maszyny wirtualnej w tryb sieci wewnętrznej, skonfiguruj dla niej statyczny adres IP `10.0.0.1`:

```bash
sudo ip addr add 10.0.0.1/24 dev enp0s3
sudo ip link set enp0s3 up
```

![Konfiguracja karty sieciowej na Linuksie](/assets/images/karta_sieciowa_linux.webp)

Zweryfikuj poprawność przypisania adresu IP komendą:

```bash
ip a
```

![Weryfikacja adresu IP](/assets/images/weryfikacja_adresu_ip.webp)

Upewnij się, że komputer z systemem Windows 11 w tej samej sieci wewnętrznej ma odpowiednio skonfigurowaną kartę (np. adres z puli `10.0.0.x`).

![Konfiguracja karty sieciowej na Windows 11](/assets/images/karta_sieciowa_windows.webp)

---

## 5. Nadanie uprawnień i przygotowanie katalogu

Ze względów bezpieczeństwa demon `vsftpd` wymaga, aby główny katalog domowy zablokowanego użytkownika (chroot) nie posiadał uprawnień zapisu bezpośrednio dla niego. Ogranicz uprawnienia do katalogu domowego:

```bash
sudo chmod a-w /home/ftpuser
```

![Nadawanie uprawnień](/assets/images/nadanie_uprawnien.webp)

Następnie utwórz podkatalog przeznaczony na pliki oraz przypisz do niego odpowiedniego właściciela:

```bash
sudo mkdir /home/ftpuser/upload
sudo chown ftpuser:ftpuser /home/ftpuser/upload
```

---

## 6. Połączenie z Windows 11

FTP nie szyfruje haseł ani przesyłanych plików. Używaj tej konfiguracji wyłącznie w zaufanej, odizolowanej sieci testowej; do przesyłania danych przez niezaufaną sieć wybierz SFTP lub FTPS.

Zrestartuj usługę `vsftpd`, aby wdrożyć wszystkie wprowadzone zmiany w konfiguracji:

```bash
sudo systemctl restart vsftpd
```

Na komputerze z systemem Windows 11 otwórz Eksplorator plików, wpisz w pasek adresu adres IP maszyny wirtualnej:

```text
ftp://10.0.0.1
```

Podczas próby połączenia podaj utworzone dane logowania (`ftpuser` oraz skonfigurowane hasło).

![Wpisywanie hasła FTP](/assets/images/wpisanie_hasla_ftp.webp)

Po pomyślnym uwierzytelnieniu uzyskasz pełny dostęp do przestrzeni dyskowej serwera w sieci wewnętrznej.