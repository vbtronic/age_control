const STORAGE_KEY = 'eudiw_wallet';
const REQUIRED_AGE = 18;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function setStatus(type, msg) {
  const el = document.getElementById('status');
  const classes = {
    loading: 'bg-blue-50 border-blue-200 text-blue-700',
    error:   'bg-red-50 border-red-200 text-red-700',
    success: 'bg-green-50 border-green-200 text-green-700'
  };
  el.className = `p-4 rounded-lg text-sm font-medium border ${classes[type]}`;
  el.textContent = msg;
  el.classList.remove('hidden');
}

function showResult(approved, age, credential) {
  const result = document.getElementById('result');
  result.classList.remove('hidden');

  if (approved) {
    result.innerHTML = `
      <div class="bg-green-50 border-2 border-green-400 rounded-xl p-8 text-center">
        <div class="text-6xl mb-4">✅</div>
        <h2 class="text-3xl font-bold text-green-700">${I18N.t('msg.approved')}</h2>
        <p class="text-green-600 mt-3 text-lg">${I18N.t('msg.age_verified')}: <strong>${age} ${I18N.t('msg.years')}</strong></p>
        <p class="text-xs text-green-400 mt-2">${I18N.t('msg.sig_ok')} · Issuer: ${credential.issuer}</p>
      </div>`;
  } else {
    result.innerHTML = `
      <div class="bg-red-50 border-2 border-red-400 rounded-xl p-8 text-center">
        <div class="text-6xl mb-4">🚫</div>
        <h2 class="text-3xl font-bold text-red-700">${I18N.t('msg.denied')}</h2>
        <p class="text-red-600 mt-3 text-lg">${I18N.t('msg.age_label')}: <strong>${age} ${I18N.t('msg.years')}</strong> — ${I18N.t('msg.required')}: <strong>${REQUIRED_AGE}+</strong></p>
        <p class="text-xs text-red-400 mt-2">${I18N.t('msg.sig_ok')} · ${I18N.t('msg.issued_label')}: ${new Date(credential.issued_at).toLocaleString()}</p>
      </div>`;
  }
}

async function rotateCredential(previousAge) {
  const keyPair = await CryptoUtils.generateKeyPair();
  const credential = {
    age: previousAge,
    issued_at: new Date().toISOString(),
    issuer: 'bruncsoft-demo-issuer',
    version: '1.0'
  };
  const signature = await CryptoUtils.sign(keyPair.privateKey, credential);
  const publicKey = await CryptoUtils.exportKey(keyPair.publicKey);
  const privateKey = await CryptoUtils.exportKey(keyPair.privateKey);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ credential, signature, publicKey, privateKey }));
}

async function verifyAge() {
  const btn = document.getElementById('btn-verify');
  btn.disabled = true;
  document.getElementById('result').classList.add('hidden');
  document.getElementById('status').classList.add('hidden');
  document.getElementById('rotation-notice').classList.add('hidden');

  // SECURITY: entire verification wrapped in try/catch
  // ANY unexpected exception = security failure = access denied, never approved
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setStatus('error', I18N.t('msg.no_credential'));
      btn.disabled = false;
      return;
    }

    let wallet;
    try {
      wallet = JSON.parse(stored);
    } catch {
      setStatus('error', I18N.t('msg.tampered'));
      btn.disabled = false;
      return;
    }

    // Explicit field validation — missing or wrong-type fields = tampered
    if (
      !wallet?.credential ||
      !wallet?.signature ||
      !wallet?.publicKey ||
      typeof wallet.credential.age !== 'number' ||
      typeof wallet.signature !== 'string' ||
      wallet.signature.length === 0 ||
      typeof wallet.publicKey !== 'object'
    ) {
      setStatus('error', I18N.t('msg.tampered'));
      btn.disabled = false;
      return;
    }

    setStatus('loading', I18N.t('msg.reading'));
    await sleep(600);

    setStatus('loading', I18N.t('msg.verifying'));
    await sleep(700);

    let pubKey;
    try {
      pubKey = await CryptoUtils.importPublicKey(wallet.publicKey);
    } catch {
      // Malformed or replaced public key
      setStatus('error', I18N.t('msg.tampered'));
      btn.disabled = false;
      return;
    }

    let valid = false;
    try {
      valid = await CryptoUtils.verify(pubKey, wallet.credential, wallet.signature);
    } catch {
      valid = false;
    }

    if (!valid) {
      setStatus('error', I18N.t('msg.invalid_sig'));
      btn.disabled = false;
      return;
    }

    setStatus('success', I18N.t('msg.sig_valid'));
    await sleep(500);

    document.getElementById('status').classList.add('hidden');

    // Only reaches here after confirmed valid signature
    showResult(wallet.credential.age >= REQUIRED_AGE, wallet.credential.age, wallet.credential);

    await rotateCredential(wallet.credential.age);
    document.getElementById('rotation-notice').classList.remove('hidden');
    btn.disabled = false;
    btn.textContent = I18N.t('verify.btn.verify_again');
    btn.setAttribute('data-i18n', 'verify.btn.verify_again');

  } catch {
    // Catch-all: any unexpected error = security failure
    setStatus('error', I18N.t('msg.tampered'));
    btn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  const walletBadge = document.getElementById('wallet-badge');

  if (existing) {
    walletBadge.innerHTML = `<span class="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full border border-green-200">✓ <span data-i18n="msg.wallet_found">${I18N.t('msg.wallet_found')}</span></span>`;
  } else {
    walletBadge.innerHTML = `<span class="inline-flex items-center gap-1.5 bg-red-100 text-red-600 text-xs font-medium px-3 py-1 rounded-full border border-red-200">✗ <span data-i18n="msg.wallet_empty">${I18N.t('msg.wallet_empty')}</span></span>`;
    document.getElementById('btn-verify').disabled = true;
  }

  document.getElementById('btn-verify').addEventListener('click', verifyAge);
});
