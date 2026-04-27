# 🛡️ Age Verification Demo

**Demonstrace ověření věku bez sdílení identity — inspirováno EU Digital Identity Wallet (EUDIW)**

Vytvořil: [Viktor Brunclík](https://vbtronic.com) · [Bruncsoft](https://bruncsoft.com)  
Licence: MIT

---

## Co to je

Webová demo aplikace simulující kryptografický tok ověření věku podle principů [EU Digital Identity Wallet](https://github.com/eu-digital-identity-wallet/av-app-android-wallet-ui). Ukazuje, jak lze dokázat věk bez odhalení identity pomocí asymetrické kryptografie (ECDSA P-256).

**Žádná databáze. Žádný backend pro data. Vše běží v prohlížeči.**

---

## Jak spustit

```bash
git clone <repo>
cd eudiw-age-demo
npm install
npm start
```

Pak otevři [http://localhost:6710](http://localhost:6710)

---

## Tok aplikace

```
[Issuer /issue.html]
  → vygeneruje ECDSA P-256 klíčový pár
  → podepíše credential { age: 16, issued_at, issuer }
  → uloží do LocalStorage (simulace mobilní peněženky)

[Peněženka]
  → LocalStorage: { credential, signature, publicKey, privateKey }

[Verifier /verify.html]
  → přečte credential + publicKey z LocalStorage
  → ověří ECDSA podpis přes Web Crypto API
  → vyhodnotí věk ≥ 18
  → zobrazí výsledek: ZAMÍTNUTO (věk 16)
  → vygeneruje nový credential + klíče (rotace)
```

---

## Technologie

| Vrstva | Technologie |
|--------|-------------|
| Kryptografie | Web Crypto API (nativní, žádná závislost) |
| Algoritmus | ECDSA P-256 + SHA-256 |
| Formát klíčů | JWK (JSON Web Key) |
| Úložiště | LocalStorage |
| Server | Node.js + Express (pouze statické soubory) |
| UI | HTML + Tailwind CSS CDN |

---

## Struktura projektu

```
eudiw-age-demo/
├── server.js              # Express server (port 6710)
├── package.json
├── LICENSE                # MIT
├── README.md
├── AGENTS.md              # Průvodce pro AI coding agenty
└── public/
    ├── index.html         # Landing page
    ├── issue.html         # Issuer — vydání credential
    ├── verify.html        # Verifier — ověření věku
    └── js/
        ├── crypto.js      # Web Crypto API utilitky (CryptoUtils)
        ├── issue.js       # Logika issuance
        └── verify.js      # Logika verifikace + rotace
```

---

## Bezpečnostní poznámky (demo vs. produkce)

| Demo | Produkce |
|------|----------|
| Privátní klíč v LocalStorage | Privátní klíč v Secure Enclave / HSM |
| Věk natvrdo 16 let | Věk z ověřeného zdroje (BankID, eID) |
| Issuer a Verifier na stejném originu | Oddělené domény / služby |
| Bez revokace credentials | CRL / OCSP revokační mechanismus |
| Bez expiry kontroly | Credential má platnost (exp claim) |

---

## Inspirace

Tento projekt je inspirován (nikoli odvozen od) **EU Digital Identity Wallet Android Reference App**:
- Repozitář: https://github.com/eu-digital-identity-wallet/av-app-android-wallet-ui
- Licence originálu: EUPL v1.2
- Protokoly v originále: OpenID4VCI, OpenID4VP, mDOC, W3C Verifiable Credentials

Tento projekt byl napsán od nuly a neobsahuje žádný kód z originálního projektu EUDIW.

---

## Licence

MIT — viz [LICENSE](./LICENSE)  
Komerční použití povoleno. Podmínka: zachovat copyright notice.
