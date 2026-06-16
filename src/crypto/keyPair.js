const crypto = require('crypto');
const { sha256 } = require('./hash');

function generateKeyPair() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'secp256k1',
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem'
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem'
    }
  });

  return { publicKey, privateKey };
}

function signData(privateKey, payload) {
  const signer = crypto.createSign('SHA256');
  signer.update(String(payload));
  signer.end();
  return signer.sign(privateKey, 'hex');
}

function verifySignature(publicKey, payload, signature) {
  const verifier = crypto.createVerify('SHA256');
  verifier.update(String(payload));
  verifier.end();
  return verifier.verify(publicKey, signature, 'hex');
}

function publicKeyFingerprint(publicKey) {
  return sha256(publicKey).slice(0, 16);
}

function getAddress(publicKey) {
  return publicKeyFingerprint(publicKey);
}

// Optional aliases, helpful later
const sign = signData;
const verify = verifySignature;

module.exports = {
  generateKeyPair,
  signData,
  verifySignature,
  publicKeyFingerprint,
  getAddress,
  sign,
  verify
};