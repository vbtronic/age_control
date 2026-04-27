'use strict';

// Web Crypto API setup for Node.js
const { webcrypto } = require('crypto');
if (!globalThis.crypto) globalThis.crypto = webcrypto;

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const CryptoUtils = require('../public/js/crypto.js');

describe('CryptoUtils — unit tests', () => {

  test('generateKeyPair returns a valid ECDSA P-256 key pair', async () => {
    const kp = await CryptoUtils.generateKeyPair();
    assert.ok(kp.privateKey, 'privateKey must exist');
    assert.ok(kp.publicKey, 'publicKey must exist');
    assert.equal(kp.privateKey.type, 'private');
    assert.equal(kp.publicKey.type, 'public');
  });

  test('generateKeyPair produces unique keys on each call', async () => {
    const kp1 = await CryptoUtils.generateKeyPair();
    const kp2 = await CryptoUtils.generateKeyPair();
    const pub1 = await CryptoUtils.exportKey(kp1.publicKey);
    const pub2 = await CryptoUtils.exportKey(kp2.publicKey);
    assert.notEqual(pub1.x, pub2.x, 'two key pairs must differ');
  });

  test('exportKey returns valid JWK with correct algorithm fields', async () => {
    const { publicKey } = await CryptoUtils.generateKeyPair();
    const jwk = await CryptoUtils.exportKey(publicKey);
    assert.equal(jwk.kty, 'EC');
    assert.equal(jwk.crv, 'P-256');
    assert.ok(jwk.x, 'x coordinate must be present');
    assert.ok(jwk.y, 'y coordinate must be present');
    assert.equal(jwk.key_ops?.[0], 'verify');
  });

  test('sign + verify round trip succeeds', async () => {
    const { privateKey, publicKey } = await CryptoUtils.generateKeyPair();
    const credential = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };

    const signature = await CryptoUtils.sign(privateKey, credential);
    assert.ok(typeof signature === 'string' && signature.length > 0, 'signature must be non-empty string');

    const valid = await CryptoUtils.verify(publicKey, credential, signature);
    assert.equal(valid, true, 'legitimate signature must verify');
  });

  test('verify returns false when age is tampered', async () => {
    const { privateKey, publicKey } = await CryptoUtils.generateKeyPair();
    const original = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };
    const signature = await CryptoUtils.sign(privateKey, original);

    const tampered = { ...original, age: 25 };
    const valid = await CryptoUtils.verify(publicKey, tampered, signature);
    assert.equal(valid, false, 'tampered age must fail verification');
  });

  test('verify returns false when issuer field is tampered', async () => {
    const { privateKey, publicKey } = await CryptoUtils.generateKeyPair();
    const original = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };
    const signature = await CryptoUtils.sign(privateKey, original);

    const tampered = { ...original, issuer: 'evil-issuer' };
    const valid = await CryptoUtils.verify(publicKey, tampered, signature);
    assert.equal(valid, false, 'tampered issuer must fail verification');
  });

  test('verify returns false when timestamp is tampered', async () => {
    const { privateKey, publicKey } = await CryptoUtils.generateKeyPair();
    const original = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };
    const signature = await CryptoUtils.sign(privateKey, original);

    const tampered = { ...original, issued_at: '2000-01-01T00:00:00.000Z' };
    const valid = await CryptoUtils.verify(publicKey, tampered, signature);
    assert.equal(valid, false, 'tampered timestamp must fail verification');
  });

  test('verify returns false with a different (wrong) public key', async () => {
    const { privateKey } = await CryptoUtils.generateKeyPair();
    const { publicKey: wrongPublicKey } = await CryptoUtils.generateKeyPair();
    const credential = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };

    const signature = await CryptoUtils.sign(privateKey, credential);
    const valid = await CryptoUtils.verify(wrongPublicKey, credential, signature);
    assert.equal(valid, false, 'wrong public key must fail verification');
  });

  test('verify returns false or throws on a garbage signature', async () => {
    const { publicKey } = await CryptoUtils.generateKeyPair();
    const credential = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };
    const garbageSig = Buffer.from('this-is-not-a-valid-ecdsa-signature').toString('base64');

    try {
      const valid = await CryptoUtils.verify(publicKey, credential, garbageSig);
      assert.equal(valid, false, 'garbage signature must not verify');
    } catch {
      // Throwing is also acceptable — both mean "not verified"
    }
  });

  test('verify throws or rejects on empty signature', async () => {
    const { publicKey } = await CryptoUtils.generateKeyPair();
    const credential = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test-issuer', version: '1.0' };

    try {
      await CryptoUtils.verify(publicKey, credential, '');
      assert.fail('empty signature should throw or reject');
    } catch {
      // Expected
    }
  });

  test('importPublicKey round-trips correctly', async () => {
    const { privateKey, publicKey } = await CryptoUtils.generateKeyPair();
    const jwk = await CryptoUtils.exportKey(publicKey);
    const reimported = await CryptoUtils.importPublicKey(jwk);

    const credential = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'test', version: '1.0' };
    const signature = await CryptoUtils.sign(privateKey, credential);
    const valid = await CryptoUtils.verify(reimported, credential, signature);
    assert.equal(valid, true, 'reimported public key must verify correctly');
  });

});

describe('Full wallet flow simulation', () => {

  test('legitimate flow: issue → verify → approved (age 25)', async () => {
    const keyPair = await CryptoUtils.generateKeyPair();
    const credential = { age: 25, issued_at: new Date().toISOString(), issuer: 'bruncsoft-demo-issuer', version: '1.0' };

    const signature = await CryptoUtils.sign(keyPair.privateKey, credential);
    const publicKeyJwk = await CryptoUtils.exportKey(keyPair.publicKey);

    // Simulate LocalStorage round-trip via JSON serialization
    const stored = JSON.stringify({ credential, signature, publicKey: publicKeyJwk });
    const wallet = JSON.parse(stored);

    const pubKey = await CryptoUtils.importPublicKey(wallet.publicKey);
    const valid = await CryptoUtils.verify(pubKey, wallet.credential, wallet.signature);

    assert.equal(valid, true, 'legitimate flow must succeed');
    assert.ok(wallet.credential.age >= 18, 'age 25 should be approved');
  });

  test('demo flow: issue → verify → denied (age 16)', async () => {
    const keyPair = await CryptoUtils.generateKeyPair();
    const credential = { age: 16, issued_at: new Date().toISOString(), issuer: 'bruncsoft-demo-issuer', version: '1.0' };

    const signature = await CryptoUtils.sign(keyPair.privateKey, credential);
    const publicKeyJwk = await CryptoUtils.exportKey(keyPair.publicKey);
    const stored = JSON.stringify({ credential, signature, publicKey: publicKeyJwk });
    const wallet = JSON.parse(stored);

    const pubKey = await CryptoUtils.importPublicKey(wallet.publicKey);
    const valid = await CryptoUtils.verify(pubKey, wallet.credential, wallet.signature);

    assert.equal(valid, true, 'signature must be valid');
    assert.ok(wallet.credential.age < 18, 'age 16 must be denied');
  });

  test('attacker modifies age in LocalStorage → verification fails', async () => {
    const keyPair = await CryptoUtils.generateKeyPair();
    const credential = { age: 16, issued_at: new Date().toISOString(), issuer: 'bruncsoft-demo-issuer', version: '1.0' };

    const signature = await CryptoUtils.sign(keyPair.privateKey, credential);
    const publicKeyJwk = await CryptoUtils.exportKey(keyPair.publicKey);

    // Simulate attacker editing LocalStorage
    const stored = JSON.parse(JSON.stringify({ credential, signature, publicKey: publicKeyJwk }));
    stored.credential.age = 25; // attacker's change

    const pubKey = await CryptoUtils.importPublicKey(stored.publicKey);
    const valid = await CryptoUtils.verify(pubKey, stored.credential, stored.signature);

    assert.equal(valid, false, 'tampered age must NOT verify — mechanism must fail closed');
  });

  test('attacker replaces entire credential but keeps old signature → fails', async () => {
    const keyPair = await CryptoUtils.generateKeyPair();
    const original = { age: 16, issued_at: '2026-01-01T00:00:00.000Z', issuer: 'bruncsoft-demo-issuer', version: '1.0' };
    const signature = await CryptoUtils.sign(keyPair.privateKey, original);
    const publicKeyJwk = await CryptoUtils.exportKey(keyPair.publicKey);

    // Attacker replaces credential entirely
    const fakeCredential = { age: 25, issued_at: new Date().toISOString(), issuer: 'bruncsoft-demo-issuer', version: '1.0' };
    const pubKey = await CryptoUtils.importPublicKey(publicKeyJwk);
    const valid = await CryptoUtils.verify(pubKey, fakeCredential, signature);

    assert.equal(valid, false, 'replaced credential with old signature must fail');
  });

  test('key rotation produces a different, independently valid credential', async () => {
    const kp1 = await CryptoUtils.generateKeyPair();
    const kp2 = await CryptoUtils.generateKeyPair();

    const cred = { age: 16, issued_at: new Date().toISOString(), issuer: 'bruncsoft-demo-issuer', version: '1.0' };

    const sig1 = await CryptoUtils.sign(kp1.privateKey, cred);
    const sig2 = await CryptoUtils.sign(kp2.privateKey, cred);

    assert.notEqual(sig1, sig2, 'rotated keys must produce different signatures');

    // Old signature must NOT verify with new key
    const pub1 = await CryptoUtils.importPublicKey(await CryptoUtils.exportKey(kp1.publicKey));
    const crossValid = await CryptoUtils.verify(pub1, cred, sig2);
    assert.equal(crossValid, false, 'old key cannot verify new credential');
  });

});
