// Pripojenie k Firebase.
// Kým je tu null, aplikácia beží v lokálnom (demo) režime a dáta ukladá iba do prehliadača.
// Postup nastavenia je v README.md. Tieto údaje nie sú tajné – dáta chránia pravidlá vo firestore.rules.
window.FIREBASE_CONFIG = null;

/* Príklad vyplnenia (hodnoty skopírujete z Firebase konzoly → Nastavenia projektu → Vaše aplikácie):
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "moja-ambulancia.firebaseapp.com",
  projectId: "moja-ambulancia",
  appId: "1:1234567890:web:abcdef"
};
*/
