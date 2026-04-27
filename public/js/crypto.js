const CryptoUtils = {
  async generateKeyPair() {
    return crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['sign', 'verify']
    );
  },

  async exportKey(key) {
    return crypto.subtle.exportKey('jwk', key);
  },

  async importPublicKey(jwk) {
    return crypto.subtle.importKey(
      'jwk', jwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      true, ['verify']
    );
  },

  async importPrivateKey(jwk) {
    return crypto.subtle.importKey(
      'jwk', jwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      true, ['sign']
    );
  },

  async sign(privateKey, data) {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const sig = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      privateKey,
      bytes
    );
    return btoa(String.fromCharCode(...new Uint8Array(sig)));
  },

  async verify(publicKey, data, signatureB64) {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const sig = Uint8Array.from(atob(signatureB64), c => c.charCodeAt(0));
    return crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      sig,
      bytes
    );
  }
};

if (typeof module !== 'undefined') module.exports = CryptoUtils;
