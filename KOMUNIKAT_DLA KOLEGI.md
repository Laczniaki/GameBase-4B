# Komunikacja dla kolegi - API i baza danych

## Opis projektu
Serwis "GryBaza" to katalog gier z ocenianiem. Użytkownicy mogą:
- Rejestrować się i logować
- Przeglądać gry
- Oceniać gry na skalę 1-5
- tworzyć własną listę "do zagrania"

## Baza danych (Prisma)
Schemat znajduje się w `prisma/schema.prisma`. Kluczowe modele:

- **Uzytkownik**: id, email (unique), haslo, rola
- **Gra**: id, tytul, kategoria, opis, oceny
- **Ocena**: id, wartosc (1-5), graId, uzytkownikId

**Ważne:** Model `Ocena` ma unikalne ograniczenie `@@unique([graId, uzytkownikId])`, które zapewnia, że jeden użytkownik może wystawić tylko jedną ocenę na jedną grę. Przy próbie nadpisania następuje update zamiast create.

## Rejestracja (bez weryfikacji kodu)

Proces rejestracji jest uproszczony - formularz zbiera email i hasło, a dane są przechowywane bezpośrednio w bazie przez Prisma Client. Nie ma wymaganej weryfikacji kodu emailowego - kolejny krok (API do rejestracji) zostanie dodany przez kolegę, gdy będzie miał czas.

## System ocen (bez API, z nadpisywaniem)

- **`src/app/gry/[id]/ocen/actions.js`** - Server action `ocenGrue`:
  - Próbuje utworzyć nową ocenę
  - Jeśli użytkownik już oceniał tę grę (unikalneconstraint), nastąpi automatyczny update
  - To pozwala na "jednorazową ocenę lub nadpisanie"

- **`src/app/gry/[id]/ocen/page.js`** - Strona formularza oceny:
  - Wybór wartości od 1-5
  - Informacja o zasadach (jeden raz na użytkownika, nadpisanie przy ponownym wystawieniu)

## Czego oczekiwane od kolegi (API)

Aby pełna funkcjonalność działała, potrzebne są następujące endpointy API:

### 1. Rejestracja
```
POST /api/auth/register
Body: { email, password }
```
- Zapisuje nowego użytkownika do bazy
- Zwraca sukces lub błąd

### 2. Logowanie
```
POST /api/auth/login
Body: { email, password }
```
- Zwraca token sesji (NextAuth credentials provider)

### 3. API gier
```
GET /api/gry - Zwraca listę gier
POST /api/gry - Dodawanie gry (wymaga roli admin)
```

## Podsumowanie komunikacji

- **Ty (koledz):** API endpointy do rejestracji i logowania
- **Ja (frontend):** Proste formularze, obsługa stanów ładowania/błędu, integracja z istniejącą bazą Prisma
- **Wspólny punkt:** Schemat bazy danych (`prisma/schema.prisma`) jest już przygotowany i nie powinien wymagać zmian w modelach (poza ewentualnym dodaniem pól do modelu Uzytkownik w przyszłości)

Pamiętaj: unikalne constraint `@@unique([graId, uzytkownikId])` w modelu `Ocena` już teraz zapobiega wystawianiu wielu ocen przez tego samego użytkownika na tę samą grę - nasz kod w Server Actions obsługuje zarówno create (pierwsza ocena), jak i update (nadpisanie).
