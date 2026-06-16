
const { hashObject } = require('../crypto/hash');
const { signData, verifySignature } = require('../crypto/keyPair');

const COINBASE_TX_ID = 'coinbase';

class Transaction {
  constructor(inputs = [], outputs = [], timestamp = Date.now(), id = null, signatures = []) {
    this.inputs = inputs;
    this.outputs = outputs;
    this.timestamp = timestamp;
    this.id = id || this.calculateId();
    this.signatures = signatures;
  }

  static coinbase(minerAddress, amount, timestamp = Date.now()) {
    return new Transaction(
      [
        {
          txId: COINBASE_TX_ID,
          outputIndex: -1,
          signature: null
        }
      ],
      [
        {
          address: minerAddress,
          amount
        }
      ],
      timestamp
    );
  }

  static create(senderAddress, recipientAddress, amount, availableUTXOs = [], changeAddress = senderAddress) {
    const owned = availableUTXOs.filter((u) => u.address === senderAddress);

    let total = 0;
    const selected = [];

    for (const utxo of owned) {
      selected.push(utxo);
      total += utxo.amount;
      if (total >= amount) break;
    }

    if (total < amount) {
      throw new Error('Insufficient balance');
    }

    const inputs = selected.map((utxo) => ({
      txId: utxo.txId,
      outputIndex: utxo.outputIndex,
      signature: null
    }));

    const outputs = [{ address: recipientAddress, amount }];

    const change = total - amount;
    if (change > 0) {
      outputs.push({ address: changeAddress, amount: change });
    }

    return new Transaction(inputs, outputs);
  }

  isCoinbase() {
    return (
      this.inputs.length === 1 &&
      this.inputs[0].txId === COINBASE_TX_ID &&
      this.inputs[0].outputIndex === -1
    );
  }

  calculateId() {
    return hashObject({
      inputs: this.inputs.map((i) => ({
        txId: i.txId,
        outputIndex: i.outputIndex
      })),
      outputs: this.outputs,
      timestamp: this.timestamp
    });
  }

  signingPayload() {
    return JSON.stringify({
      inputs: this.inputs.map((i) => ({
        txId: i.txId,
        outputIndex: i.outputIndex
      })),
      outputs: this.outputs,
      timestamp: this.timestamp
    });
  }

  sign(privateKey, publicKey) {
    if (this.isCoinbase()) {
      throw new Error('Cannot sign coinbase');
    }

    const payload = this.signingPayload();

    this.signatures = this.inputs.map(() => signData(privateKey, payload));
    this.signatures._publicKey = publicKey;

    return this.signatures;
  }

  verify() {
    if (this.isCoinbase()) {
      return true;
    }

    if (!this.signatures || !Array.isArray(this.signatures)) {
      return false;
    }

    if (this.signatures.length !== this.inputs.length) {
      return false;
    }

    if (!this.signatures._publicKey) {
      return false;
    }

    const payload = this.signingPayload();
    return this.signatures.every((sig) =>
      verifySignature(this.signatures._publicKey, payload, sig)
    );
  }

  toJSON() {
    return {
      id: this.id,
      inputs: this.inputs,
      outputs: this.outputs,
      timestamp: this.timestamp,
      signatures: Array.isArray(this.signatures) ? [...this.signatures] : [],
      signaturePublicKey: this.signatures?._publicKey || null
    };
  }

  static fromJSON(data) {
    const signatures = Array.isArray(data.signatures) ? [...data.signatures] : [];
    if (data.signaturePublicKey) {
      signatures._publicKey = data.signaturePublicKey;
    }

    return new Transaction(
      data.inputs || [],
      data.outputs || [],
      data.timestamp,
      data.id,
      signatures
    );
  }
}

module.exports = {
  Transaction,
  COINBASE_TX_ID
};