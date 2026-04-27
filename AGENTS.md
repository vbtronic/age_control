# AGENTS.md — Age Verification Demo

Průvodce pro AI coding agenty (Claude Code a další) pracující s tímto projektem.

---

## Přehled projektu

Jednoduchá Node.js + vanilla JS webová aplikace demonstrující EUDIW-inspirovaný tok ověření věku.
Žádný framework, žádná DB, žádný bundler. Express slouží pouze jako statický file server.

**Port:** 6710 (konfigurovatelný přes `PORT` env var)

---

## Klíčové soubory

| Soubor | Účel |
|--------|------|
| `server.js` | Express server, port 6710, servuje `public/` |
| `public/js/crypto.js` | Všechna kryptografie — `CryptoUtils` objekt |
| `public/js/issue.js` | Logika Issuer stránky |
| `public/js/verify.js` | Logika Verifier stránky + rotace |
| `public/index.html` | Landing page |
| `public/issue.html` | Issuer UI |
| `public/verify.html` | Verifier UI |

---

## Datový model (LocalStorage)

Klíč: `eudiw_wallet`

```json
{
  "credential": {
    "age": 16,
    "issued_at": "ISO 8601 timestamp",
    "issuer": "bruncsoft-demo-issuer",
    "version": "1.0"
  },
  "signature": "base64(ECDSA podpis nad JSON.stringify(credential))",
  "publicKey": { "...JWK formát ECDSA P-256 veřejného klíče..." },
  "privateKey": { "...JWK formát ECDSA P-256 privátního klíče..." }
}
```

---

## CryptoUtils API

```javascript
CryptoUtils.generateKeyPair()          // → CryptoKeyPair
CryptoUtils.exportKey(key)             // → JWK object
CryptoUtils.importPublicKey(jwk)       // → CryptoKey (verify)
CryptoUtils.importPrivateKey(jwk)      // → CryptoKey (sign)
CryptoUtils.sign(privateKey, data)     // → base64 string
CryptoUtils.verify(publicKey, data, signatureB64)  // → boolean
```

Všechny funkce jsou `async`. Algoritmus: ECDSA P-256 + SHA-256 přes `window.crypto.subtle`.

---

## Jak přidat novou feature

### Změna demo věku
V `public/js/issue.js`: konstanta `DEMO_AGE = 16`  
V `public/js/verify.js`: konstanta `REQUIRED_AGE = 18`

### Přidání expiry k credential
V `issue.js` přidat do `credential` objekt: `exp: new Date(Date.now() + 3600_000).toISOString()`  
V `verify.js` přidat kontrolu: `if (new Date(credential.exp) < new Date()) { ... }`

### Přidání nové stránky
1. Vytvoř `public/nazev.html` se stejným headerem/footerem jako ostatní stránky
2. Přidej `<script>` tagy pro `crypto.js` a nový JS soubor
3. Přidej link do `<nav>` ve všech třech HTML souborech

---

## Testování

Aplikace nemá automatizované testy (je to demo). Manuální test:
1. `npm start`
2. Otevři `http://localhost:6710`
3. Issue → klikni "Vydat Credential" → zkontroluj LocalStorage v DevTools
4. Verify → klikni "Ověřit věk" → mělo by zobrazit ZAMÍTNUTO (věk 16)
5. Zkus pozměnit `age` v LocalStorage → ověření musí selhat s chybou podpisu

---

## Závislosti

Pouze `express` (npm). Tailwind CSS přes CDN — nevyžaduje build krok.  
Web Crypto API je nativní v moderních prohlížečích, žádná krypto knihovna není nutná.

---

## Co NEDĚLAT

- Nepřidávat build systém (webpack, vite) bez dobrého důvodu — demo záměrně nemá bundler
- Neukládat privátní klíče mimo LocalStorage v tomto demu (produkční řešení je scope jiného projektu)
- Neměnit kryptografický algoritmus bez aktualizace `crypto.js` i obou stránek
- Nemixovat EUPL kód z originálního EUDIW projektu — tento projekt je čistě MIT
