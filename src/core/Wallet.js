const { generateKeyPair, publicKeyFingerprint } = require('../crypto/keyPair');
const { Transaction } = require('./Transaction');

class Wallet {
  constructor() {
    this.keyPair = generateKeyPair();
    this.address = publicKeyFingerprint(this.keyPair.publicKey);
  }

  getPublicKey() {
    return this.keyPair.publicKey;
  }

  createTransaction(recipient, amount, availableUTXOs = []) {
    const tx = Transaction.create(
      this.address,
      recipient,
      amount,
      availableUTXOs,
      this.address
    );

    tx.sign(this.keyPair.privateKey, this.keyPair.publicKey);
    return tx;
  }
}

module.exports = {
  Wallet
};