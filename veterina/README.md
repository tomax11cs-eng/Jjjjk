# Rezervačný systém pre veterinárnu ambulanciu

Samostatná webová aplikácia v jednom súbore (`index.html`), bez servera a bez inštalácie.

## Funkcie

**Pre klientov (záložka „Objednať sa“)**
- výber služby (vyšetrenie, očkovanie, čipovanie, stomatológia, zákrok, RTG/USG…) s dĺžkou trvania,
- výber dňa a voľného času podľa ordinačných hodín; obsadené termíny sa nedajú zvoliť,
- údaje o majiteľovi a zvieratku, súhlas so spracovaním údajov,
- kód rezervácie + pridanie do kalendára (.ics s pripomienkou 2 h vopred).

**Moja rezervácia** – vyhľadanie podľa kódu a telefónu, zrušenie, ordinačné hodiny.

**Ambulancia (personál, PIN `1234`)**
- štatistiky, denný program s prepínaním dní, stavy Vybavené / Neprišiel / Zrušené,
- telefonické objednávky, blokovanie dňa (dovolenka), tlač programu,
- vyhľadávanie a filtrovanie, export CSV (pre Excel), záloha/obnova JSON,
- nastavenia: názov, adresa, pohotovostný telefón, dĺžka slotu, ordinačné hodiny, PIN.

## Dôležité obmedzenie

Dáta sa ukladajú do `localStorage` prehliadača – teda **iba na jednom zariadení**.
Na skutočné používanie (klienti z vlastných mobilov, ambulancia na svojom PC) treba
pridať spoločné úložisko (napr. Firebase, Supabase alebo vlastný server) a odosielanie
potvrdení e-mailom/SMS. PIN v prehliadači nie je skutočné zabezpečenie.
