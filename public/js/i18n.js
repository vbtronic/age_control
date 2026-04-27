const I18N = {
  current: 'cs',

  strings: {
    cs: {
      'nav.home': 'Domů',
      'nav.issuer': 'Issuer',
      'nav.verifier': 'Verifier',

      'index.badge': 'DEMO · OPEN SOURCE · MIT',
      'index.hero.title': 'Ověření věku bez sdílení identity',
      'index.hero.desc': 'Demonstrace kryptografického toku inspirovaného <strong>EU Digital Identity Wallet (EUDIW)</strong>. Věk se ověřuje pomocí ECDSA podpisu — bez hesla, bez databáze, bez serveru.',
      'index.step1.title': '1. Issuer',
      'index.step1.desc': 'Vydá podepsaný credential s věkem. Uloží do peněženky (LocalStorage).',
      'index.step2.title': '2. Peněženka',
      'index.step2.desc': 'Credential + klíč uložen v LocalStorage. Uživatel ho přenáší.',
      'index.step3.title': '3. Verifier',
      'index.step3.desc': 'Ověří ECDSA podpis. Schválí nebo zamítne. Credential se obnoví.',
      'index.tech.title': 'Jak to funguje technicky',
      'index.tech.crypto.title': 'Kryptografie',
      'index.tech.crypto.desc': 'ECDSA P-256 přes Web Crypto API (nativní v prohlížeči, žádná knihovna)',
      'index.tech.storage.title': 'Úložiště',
      'index.tech.storage.desc': 'LocalStorage simuluje mobilní peněženku. V produkci by byl HSM nebo Secure Enclave.',
      'index.tech.disclosure.title': 'Selective Disclosure',
      'index.tech.disclosure.desc': 'Verifier vidí jen věk (16), ne jméno, rodné číslo ani žádná jiná data.',
      'index.tech.rotation.title': 'Rotace klíče',
      'index.tech.rotation.desc': 'Po každém ověření se vygeneruje nový credential + klíčový pár (one-time use).',
      'index.btn.issuer': '🏛️ Spustit Issuer',
      'index.btn.verifier': '🔍 Spustit Verifier',

      'issue.step.label': 'Issuer — vydání credential',
      'issue.heading': '🏛️ Issuer — vydání Age Credential',
      'issue.desc': 'Issuer vygeneruje kryptografický klíčový pár (ECDSA P-256), podepíše věkový credential a uloží ho do vaší peněženky (LocalStorage). Demo věk je pevně nastaven na 16 let.',
      'issue.label.age_input': 'Věk:',
      'issue.btn.issue': 'Vydat Credential',
      'issue.btn.reissue': 'Vydat nový Credential',
      'issue.btn.clear': 'Vymazat peněženku',
      'issue.btn.goto_verify': 'Přejít na Verifier →',
      'issue.empty.title': 'Peněženka je prázdná',
      'issue.empty.desc': 'Klikněte na „Vydat Credential" pro zahájení',
      'issue.credential.title': 'Credential vydán a uložen do peněženky',
      'issue.label.age': 'Věk (demo)',
      'issue.label.issued': 'Vydáno',
      'issue.label.issuer': 'Issuer',
      'issue.crypto.title': '🔐 Kryptografické údaje',
      'issue.label.sig': 'ECDSA Podpis (zkrácený)',
      'issue.label.pubkey': 'Veřejný klíč · x souřadnice (zkrácená)',
      'issue.raw.title': '📄 Raw Credential JSON',
      'issue.warning': 'Privátní klíč je v tomto demu uložen v LocalStorage pro jednoduchost. V produkci by byl uložen v Secure Enclave nebo HSM a nikdy by neopustil zařízení.',

      'verify.step.label': 'Verifier — ověření věku',
      'verify.heading': '🔍 Verifier — ověření věku',
      'verify.desc': 'Verifier přečte credential z vaší peněženky (LocalStorage), ověří ECDSA podpis a vyhodnotí, zda je věk ≥ 18 let. Po ověření se credential automaticky obnoví.',
      'verify.wallet.label': 'Stav peněženky',
      'verify.btn.verify': 'Ověřit věk',
      'verify.btn.verify_again': 'Ověřit znovu',
      'verify.btn.back': '← Zpět na Issuer',
      'verify.rotation': '🔄 Credential obnoven. Po každém ověření se automaticky vygeneruje nový klíčový pár a credential (simulace one-time use z EUDIW standardu).',
      'verify.howto.title': 'Co se děje pod kapotou',
      'verify.howto.note': 'Verifier nikdy nevidí privátní klíč. Tamperingem credential v LocalStorage se podpis rozbije a ověření selže.',

      'msg.issuing': 'Vydávám...',
      'msg.reading': '⏳ Čtu credential z peněženky…',
      'msg.verifying': '🔐 Ověřuji kryptografický podpis (ECDSA P-256)…',
      'msg.sig_valid': '✓ Podpis platný. Vyhodnocuji věk…',
      'msg.no_credential': '✗ Žádný credential v peněžence. Nejdříve navštivte stránku Issuer.',
      'msg.invalid_sig': '✗ Podpis je neplatný! Credential byl pozměněn nebo zfalšován.',
      'msg.tampered': '✗ Bezpečnostní chyba: data byla pozměněna nebo jsou poškozená.',
      'msg.approved': 'PŘÍSTUP POVOLEN',
      'msg.denied': 'PŘÍSTUP ZAMÍTNUT',
      'msg.age_verified': 'Věk ověřen',
      'msg.age_label': 'Věk',
      'msg.required': 'požadováno',
      'msg.years': 'let',
      'msg.sig_ok': 'Podpis: platný',
      'msg.issued_label': 'Vydáno',
      'msg.wallet_found': 'Credential nalezen v peněžence',
      'msg.wallet_empty': 'Peněženka prázdná — nejdříve navštivte Issuer',

      'footer.license': 'MIT Licence',
      'footer.inspired': 'Inspirováno',
    },

    en: {
      'nav.home': 'Home',
      'nav.issuer': 'Issuer',
      'nav.verifier': 'Verifier',

      'index.badge': 'DEMO · OPEN SOURCE · MIT',
      'index.hero.title': 'Age Verification Without Sharing Identity',
      'index.hero.desc': 'A demonstration of a cryptographic flow inspired by <strong>EU Digital Identity Wallet (EUDIW)</strong>. Age is verified using an ECDSA signature — no password, no database, no server.',
      'index.step1.title': '1. Issuer',
      'index.step1.desc': 'Issues a signed age credential. Stores it in the wallet (LocalStorage).',
      'index.step2.title': '2. Wallet',
      'index.step2.desc': 'Credential + key stored in LocalStorage. User carries it.',
      'index.step3.title': '3. Verifier',
      'index.step3.desc': 'Verifies ECDSA signature. Approves or denies. Credential is rotated.',
      'index.tech.title': 'How it works technically',
      'index.tech.crypto.title': 'Cryptography',
      'index.tech.crypto.desc': 'ECDSA P-256 via Web Crypto API (native in browser, no library needed)',
      'index.tech.storage.title': 'Storage',
      'index.tech.storage.desc': 'LocalStorage simulates a mobile wallet. Production would use HSM or Secure Enclave.',
      'index.tech.disclosure.title': 'Selective Disclosure',
      'index.tech.disclosure.desc': 'Verifier sees only age (16) — no name, ID number, or any other data.',
      'index.tech.rotation.title': 'Key Rotation',
      'index.tech.rotation.desc': 'After each verification a new credential + key pair is generated (one-time use).',
      'index.btn.issuer': '🏛️ Open Issuer',
      'index.btn.verifier': '🔍 Open Verifier',

      'issue.step.label': 'Issuer — issue credential',
      'issue.heading': '🏛️ Issuer — Issue Age Credential',
      'issue.desc': 'The issuer generates a cryptographic key pair (ECDSA P-256), signs an age credential, and stores it in your wallet (LocalStorage). The demo age is hardcoded to 16.',
      'issue.label.age_input': 'Age:',
      'issue.btn.issue': 'Issue Credential',
      'issue.btn.reissue': 'Issue New Credential',
      'issue.btn.clear': 'Clear wallet',
      'issue.btn.goto_verify': 'Go to Verifier →',
      'issue.empty.title': 'Wallet is empty',
      'issue.empty.desc': 'Click "Issue Credential" to get started',
      'issue.credential.title': 'Credential issued and stored in wallet',
      'issue.label.age': 'Age (demo)',
      'issue.label.issued': 'Issued',
      'issue.label.issuer': 'Issuer',
      'issue.crypto.title': '🔐 Cryptographic Details',
      'issue.label.sig': 'ECDSA Signature (truncated)',
      'issue.label.pubkey': 'Public key · x coordinate (truncated)',
      'issue.raw.title': '📄 Raw Credential JSON',
      'issue.warning': 'The private key is stored in LocalStorage in this demo for simplicity. In production it would be stored in a Secure Enclave or HSM and would never leave the device.',

      'verify.step.label': 'Verifier — age verification',
      'verify.heading': '🔍 Verifier — Age Verification',
      'verify.desc': 'The verifier reads the credential from your wallet (LocalStorage), verifies the ECDSA signature, and checks if age ≥ 18. After verification the credential is automatically rotated.',
      'verify.wallet.label': 'Wallet status',
      'verify.btn.verify': 'Verify Age',
      'verify.btn.verify_again': 'Verify again',
      'verify.btn.back': '← Back to Issuer',
      'verify.rotation': '🔄 Credential rotated. After each verification a new key pair and credential are generated (simulating EUDIW one-time use).',
      'verify.howto.title': 'What happens under the hood',
      'verify.howto.note': 'Verifier never sees the private key. Tampering with the credential in LocalStorage breaks the signature and verification fails.',

      'msg.issuing': 'Issuing...',
      'msg.reading': '⏳ Reading credential from wallet…',
      'msg.verifying': '🔐 Verifying cryptographic signature (ECDSA P-256)…',
      'msg.sig_valid': '✓ Signature valid. Evaluating age…',
      'msg.no_credential': '✗ No credential in wallet. Please visit the Issuer page first.',
      'msg.invalid_sig': '✗ Invalid signature! The credential has been tampered with or forged.',
      'msg.tampered': '✗ Security error: data has been tampered with or is corrupted.',
      'msg.approved': 'ACCESS GRANTED',
      'msg.denied': 'ACCESS DENIED',
      'msg.age_verified': 'Age verified',
      'msg.age_label': 'Age',
      'msg.required': 'required',
      'msg.years': 'years',
      'msg.sig_ok': 'Signature: valid',
      'msg.issued_label': 'Issued',
      'msg.wallet_found': 'Credential found in wallet',
      'msg.wallet_empty': 'Wallet empty — please visit Issuer first',

      'footer.license': 'MIT License',
      'footer.inspired': 'Inspired by',
    }
  },

  t(key) {
    return this.strings[this.current]?.[key] ?? key;
  },

  apply() {
    const lang = this.current;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.strings[lang]?.[key];
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = this.strings[lang]?.[key];
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const active = btn.dataset.langBtn === lang;
      btn.className = active
        ? 'px-2.5 py-0.5 rounded font-bold text-xs bg-[#FFCC00] text-[#003399] transition-colors'
        : 'px-2.5 py-0.5 rounded font-bold text-xs text-blue-200 hover:text-white transition-colors';
    });
    document.documentElement.lang = lang === 'cs' ? 'cs' : 'en';
  },

  set(lang) {
    this.current = lang;
    localStorage.setItem('eudiw_lang', lang);
    this.apply();
  },

  init() {
    this.current = localStorage.getItem('eudiw_lang') || 'cs';
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.apply());
    } else {
      this.apply();
    }
  }
};

I18N.init();
