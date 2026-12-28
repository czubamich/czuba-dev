# Deploy

Cloudflare Pages — auto-deploy na każdy push do `main`.

## Ustawienia CF Pages dashboard

| Ustawienie | Wartość |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `NODE_VERSION=20` (zmienna env) |

## Konfiguracja (`public/config.json`)

| Pole | Typ | Opis |
|---|---|---|
| `name` | string | Imię i nazwisko |
| `careerStartYear` | number | Rok startu kariery — lata liczone dynamicznie |
| `email` | string | Adres e-mail do kontaktu |
| `github` | string | Nazwa użytkownika GitHub |
| `linkedin` | string | Slug profilu LinkedIn (po `/in/`) |
| `photoUrl` | string | Nazwa pliku zdjęcia w `public/` (np. `profile.jpg`); pusty = inicjały |
| `accentHue` | number (0–360) | Odcień całego arkusza: tła, linii i rysunków (oklch). Jasności są stałe w `src/styles/global.css`, więc kontrast zostaje. Żółty akcent jest niezależny |
| `defaultLanguage` | `pl` / `en` | Domyślny język przy pierwszej wizycie |
| `phone` | string (opcjonalne) | Numer telefonu w sekcji kontaktu i w kodzie QR — pusty = ukryty |
| `companyTaxId` | string (opcjonalne) | NIP w sekcji kontaktu — pusty = ukryty |
| `companyRegon` | string (opcjonalne) | REGON w sekcji kontaktu — pusty = ukryty |

Kod QR i plik `.vcf` w sekcji kontaktu powstają w przeglądarce z `name`, `email` i `phone` (`src/lib/vcard.ts`), nie trzeba ich generować osobno.

Zmiana config → commit → auto-deploy. Bez rebuildu ręcznego.

## Zdjęcie

Wrzuć plik (np. `profile.jpg`) do `public/` i ustaw `photoUrl` w `config.json`. Brak pliku → inicjały.

## i18n

Teksty w `src/i18n/pl.json` i `src/i18n/en.json`. Zmiana tekstu wymaga rebuildu. Test pilnuje, żeby oba pliki miały te same klucze.

## Wygląd

- Strona to rysunek techniczny. Żółty oznacza to, co buduje Michael, i dane w ruchu; nie służy do ozdoby.
- Rysunki: `src/components/scenes/`, z klocków w `src/components/iso/Iso.tsx`; geometria w `src/lib/iso.ts`.
- Font `src/assets/fonts/saira-subset.woff2` zawiera tylko ASCII, polskie litery i podstawową interpunkcję. Inne znaki (np. niemieckie) wymagają nowego podzbioru.

## Testy

`npm test` (vitest) i `npm run build` (sprawdza też typy).
