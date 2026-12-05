# Świąteczny quiz online

Gra w stylu teleturnieju. Prowadzący otwiera grę na swoim telefonie (albo laptopie podłączonym do TV),
a znajomi dołączają ze swoich telefonów przez link, kod QR albo 4-literowy kod. Działa przez internet,
więc nie trzeba być w tym samym Wi‑Fi.

- **Gracze:** `https://<twoja-nazwa>.github.io/<repozytorium>/`
- **Prowadzący:** `https://<twoja-nazwa>.github.io/<repozytorium>/host.html`

## Jak grać

1. Prowadzący otwiera `host.html`. Pojawi się kod gry i kod QR.
2. Znajomi skanują kod QR albo wchodzą na stronę główną i wpisują kod, potem swoje imię.
3. Prowadzący też może grać: wpisuje swoje imię w poczekalni i odpowiada na swoim ekranie.
4. Start. Szybsza dobra odpowiedź daje 500–1000 pkt, seria dobrych odpowiedzi daje bonus.

Telefon prowadzącego „trzyma” grę: nie wyłączaj ekranu i nie przełączaj się na inną aplikację w trakcie gry.
Odświeżenie strony nic nie psuje, bo stan gry jest zapisany w telefonie.

## Publikacja na GitHub Pages

Repozytorium → **Settings** → **Pages** → *Build and deployment*: **Deploy from a branch**,
gałąź **main**, folder **/ (root)** → Save. Po minucie gra jest pod adresem podanym na tej stronie.

## Jak to działa

Strona jest w pełni statyczna. Telefony wymieniają się wiadomościami przez Supabase Realtime
(kanał „broadcast”; nic nie jest zapisywane w bazie). Adres projektu i publiczny klucz są w `common.js`.
To klucz publikowalny (publishable), przeznaczony do użycia w przeglądarce.

Test bez internetu: dopisz `?local=1` do adresu i otwórz prowadzącego i graczy w kartach jednej przeglądarki.

## Własne pytania

Edytuj `questions.js`. Pierwsza odpowiedź na liście jest poprawna (gra losuje kolejność).

---
Dołączone biblioteki: `supabase.js` (supabase-js 2.45.4, MIT), `qrcode.js` (qrcode-generator, Kazuhiko Arase, MIT).
