class UTXOSet {
  constructor() {
    this.utxos = new Map();
  }

  static makeKey(txId, outputIndex) {
    return `${txId}:${outputIndex}`;
  }

  add(tx) {
    tx.outputs.forEach((output, index) => {
      const key = UTXOSet.makeKey(tx.id, index);
      this.utxos.set(key, {
        txId: tx.id,
        outputIndex: index,
        address: output.address,
        amount: output.amount
      });
    });
  }

  has(txId, outputIndex) {
    return this.utxos.has(UTXOSet.makeKey(txId, outputIndex));
  }

  get(txId, outputIndex) {
    return this.utxos.get(UTXOSet.makeKey(txId, outputIndex));
  }

  remove(txId, outputIndex) {
    this.utxos.delete(UTXOSet.makeKey(txId, outputIndex));
  }

  applyTransaction(tx) {
    if (!tx.isCoinbase()) {
      tx.inputs.forEach((input) => {
        this.remove(input.txId, input.outputIndex);
      });
    }

    this.add(tx);
  }

  spend(tx) {
    this.applyTransaction(tx);
  }

  getUnspentForAddress(address) {
    return Array.from(this.utxos.values()).filter((u) => u.address === address);
  }

  getBalance(address) {
    return this.getUnspentForAddress(address).reduce((sum, u) => sum + u.amount, 0);
  }

  clone() {
    const copy = new UTXOSet();
    for (const [k, v] of this.utxos.entries()) {
      copy.utxos.set(k, { ...v });
    }
    return copy;
  }

  toJSON() {
    return {
      utxos: Array.from(this.utxos.entries())
    };
  }

  static fromJSON(data) {
    const set = new UTXOSet();
    for (const [k, v] of data.utxos || []) {
      set.utxos.set(k, v);
    }
    return set;
  }
}

module.exports = {
  UTXOSet
};
