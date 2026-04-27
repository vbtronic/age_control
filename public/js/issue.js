const STORAGE_KEY = 'eudiw_wallet';
const DEMO_AGE = 16;

async function issueCredential() {
  const btn = document.getElementById('btn-issue');
  btn.disabled = true;
  btn.textContent = I18N.t('msg.issuing');

  const keyPair = await CryptoUtils.generateKeyPair();

  const inputAge = parseInt(document.getElementById('input-age').value, 10);
  const age = (!isNaN(inputAge) && inputAge >= 1 && inputAge <= 120) ? inputAge : DEMO_AGE;

  const credential = {
    age,
    issued_at: new Date().toISOString(),
    issuer: 'bruncsoft-demo-issuer',
    version: '1.0'
  };

  const signature = await CryptoUtils.sign(keyPair.privateKey, credential);
  const publicKey = await CryptoUtils.exportKey(keyPair.publicKey);
  const privateKey = await CryptoUtils.exportKey(keyPair.privateKey);

  const wallet = { credential, signature, publicKey, privateKey };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet));

  renderWallet(wallet);
  btn.disabled = false;
  btn.textContent = I18N.t('issue.btn.reissue');
  btn.setAttribute('data-i18n', 'issue.btn.reissue');
}

function renderWallet(wallet) {
  document.getElementById('empty-state').classList.add('hidden');
  document.getElementById('credential-display').classList.remove('hidden');

  document.getElementById('cred-age').textContent = wallet.credential.age;
  document.getElementById('cred-issued').textContent = new Date(wallet.credential.issued_at).toLocaleString();
  document.getElementById('cred-issuer').textContent = wallet.credential.issuer;
  document.getElementById('cred-sig').textContent = wallet.signature.substring(0, 48) + '…';
  document.getElementById('cred-pubkey').textContent = wallet.publicKey.x.substring(0, 32) + '…';
  document.getElementById('cred-json').textContent = JSON.stringify(wallet.credential, null, 2);
}

document.addEventListener('DOMContentLoaded', () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (existing) {
    renderWallet(JSON.parse(existing));
    const btn = document.getElementById('btn-issue');
    btn.textContent = I18N.t('issue.btn.reissue');
    btn.setAttribute('data-i18n', 'issue.btn.reissue');
  }

  document.getElementById('btn-issue').addEventListener('click', issueCredential);

  document.getElementById('btn-goto-verify').addEventListener('click', () => {
    window.location.href = '/verify.html';
  });

  document.getElementById('btn-clear').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  });
});
