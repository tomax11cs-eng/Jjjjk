# Rezervačný systém pre veterinárnu ambulanciu

Webová aplikácia bez inštalácie a bez vlastného servera. Má dva režimy:

| Režim | Kedy | Kde sú dáta |
|---|---|---|
| **Lokálny (demo)** | `firebase-config.js` obsahuje `null` | iba v prehliadači jedného zariadenia |
| **Firebase** | `firebase-config.js` je vyplnený | spoločná databáza v cloude, zmeny vidia všetci okamžite |

## Súbory

- `index.html` – celá aplikácia (vzhľad aj logika)
- `firebase-config.js` – pripojenie k vášmu Firebase projektu
- `firestore.rules` – bezpečnostné pravidlá databázy (kto čo smie čítať a meniť)
- `firebase.json` – nastavenie pre Firebase CLI (nasadenie pravidiel, lokálny emulátor)

## Funkcie

**Pre klientov („Objednať sa“)**
- výber služby, dňa a voľného času podľa ordinačných hodín; obsadené časy sa aktualizujú v reálnom čase,
- údaje o majiteľovi a zvieratku, súhlas so spracovaním údajov,
- kód rezervácie a pridanie do kalendára (.ics s pripomienkou 2 h vopred).

**Moja rezervácia** – vyhľadanie podľa kódu a telefónu, zrušenie (uvoľní termín pre ostatných).

**Ambulancia (personál)**
- štatistiky, denný program, stavy Vybavené / Neprišiel / Zrušené / Obnoviť,
- telefonické objednávky, blokovanie dňa (dovolenka), tlač programu,
- vyhľadávanie a filtre, export CSV (Excel), záloha JSON,
- nastavenia: názov, adresa, pohotovostný telefón, dĺžka slotu, ordinačné hodiny.

Prihlásenie: v lokálnom režime PIN (predvolený `1234`), vo Firebase režime e-mail a heslo.

## Nastavenie Firebase (cca 15 minút, bezplatný plán Spark stačí)

1. Otvorte <https://console.firebase.google.com> → **Pridať projekt** (Google Analytics nie je potrebné).
2. **Build → Firestore Database → Vytvoriť databázu**
   - lokalita: niektorá v EÚ (napr. `eur3` alebo `europe-west3` Frankfurt) – kvôli GDPR,
   - režim: **produkčný**.
3. Vo Firestore otvorte záložku **Pravidlá (Rules)**, nahraďte obsah textom zo súboru `firestore.rules` a kliknite **Publikovať**.
4. **Build → Authentication → Začať** → zapnite poskytovateľa **E-mail/heslo**.
   V záložke **Používatelia** kliknite **Pridať používateľa** pre každého člena personálu
   a skopírujte si jeho **UID**.
5. Vo Firestore → **Údaje** → **Začať kolekciu** s názvom `staff`.
   Ako **ID dokumentu** vložte UID používateľa a pridajte pole napr. `name` = „MVDr. Novák“.
   Pre každého ďalšieho člena personálu pridajte ďalší dokument s jeho UID.
   *Bez tohto kroku sa účet síce prihlási, ale aplikácia ho do ambulancie nepustí.*
6. **Nastavenia projektu (ozubené koliesko) → Vaše aplikácie → Web (`</>`)** → zaregistrujte aplikáciu
   a skopírujte objekt `firebaseConfig` do súboru `firebase-config.js` namiesto `null`.
7. Nahrajte zmeny (napr. na GitHub Pages) a otvorte stránku. V záložke Ambulancia by malo byť
   „☁️ Spoločná databáza Firebase“. Prvým uložením Nastavení sa vytvorí aj ich záznam v databáze.

Údaje v `firebase-config.js` nie sú tajné – databázu chránia pravidlá z kroku 3.

Pravidlá môžete nasadiť aj cez príkazový riadok: `npx firebase-tools deploy --only firestore:rules --project ID_PROJEKTU`.

## Čo zabezpečujú pravidlá

- Návštevník bez prihlásenia môže čítať nastavenia a **obsadené časy bez osobných údajov** (kolekcia `days`).
- Môže vytvoriť rezerváciu len so stavom „Objednané“ a len s povolenými poľami.
- Konkrétnu rezerváciu vidí iba ten, kto pozná jej 8-znakový kód; môže ju jedine zrušiť.
- **Zoznam všetkých rezervácií**, zmeny stavov, mazanie a nastavenia má iba personál (účet uvedený v `staff`).
- Personál sa dá pridať iba ručne vo Firebase konzole – nie z aplikácie.

## Štruktúra databázy

```
config/settings     nastavenia ambulancie
bookings/{KÓD}      rezervácia (osobné údaje)
days/{RRRR-MM-DD}   { busy: { KÓD: { s: začiatok, e: koniec } } } – obsadenosť v minútach od polnoci
staff/{UID}         účty personálu
```

## Lokálne testovanie s emulátorom

```
npx firebase-tools emulators:start --only firestore,auth --project demo-vet
```
a do `firebase-config.js` dočasne vložte:
```js
window.FIREBASE_CONFIG = { apiKey: "x", projectId: "demo-vet", authDomain: "x" };
window.FIREBASE_EMULATOR = true;
```

## Ďalšie možné rozšírenia

- potvrdenia a pripomienky e-mailom/SMS (Firebase Extensions „Trigger Email“ alebo Cloud Functions),
- úprava zoznamu služieb priamo v aplikácii (zatiaľ sú v predvolených nastaveniach v `index.html`).
