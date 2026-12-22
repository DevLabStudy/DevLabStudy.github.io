# DevLabStudy.github.io

Publiczna strona ekosystemu DevLabStudy: homelab, poradniki, benchmarki, aplikacje Windows/Android/Garmin oraz projekty Linux.

## Aktywne projekty

| Projekt | Platforma | Status |
| --- | --- | --- |
| Homelab Control Center | Windows x64 | stabilna `v1.1.1` |
| Homelab Control Center Mobile | Android | testowa `v0.1.1-alpha` |
| DevLab Network Toolkit | Android | stabilna `v1.1.1`; `v1.1.2` debug |
| dinstall | Linux | `v2.1.2`; AppImage, DEB i RPM |
| DevLabOS | Linux | ISO `v1.0.0`; kod/overlay `v1.1` |
| DiskScript | Windows / Rust | kod źródłowy, brak wydania binarnego |
| Orbit | Docker / Python | kod źródłowy, dokumentacja instalacji |
| Pulse Lang | Rust | kod źródłowy |
| Garmin Connect IQ | Garmin / Monkey C | w testach, instalacja publiczna wyłączona |

## Struktura

- `index.html` — strona główna i katalog najważniejszych projektów
- `apps.html` — pełny katalog z oznaczeniem statusu każdej aplikacji
- `_layouts/default.html` — wspólna nawigacja, motywy, SEO, stopka i skrypty
- `_posts/`, `_poradniki/`, `_updates/` — treści Jekyll
- `assets/css/pages.css` — źródłowe style komponentów
- `assets/css/pages.min.css` — zminifikowana wersja ładowana przez layout

## Lokalny podgląd

Jeżeli środowisko ma zainstalowany Ruby/Jekyll:

```bash
bundle install
bundle exec jekyll serve
```

Otwórz `http://127.0.0.1:4000`.

Bez Jekyll strony nadal można sprawdzić statycznie:

```bash
git diff --check
python -m json.tool search.json
python -m json.tool ai-catalog.json
```

## Zasada aktualizacji wersji

- stabilne wydanie: link do `releases/latest`,
- prerelease lub brak stabilnego obrazu: link do konkretnego taga,
- projekt bez binariów: etykieta „Kod źródłowy” i link do repozytorium,
- historia szkiców z `published: false` pozostaje poza publikacją.
