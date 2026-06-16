const { Transaction } = require('./Transaction');
const { UTXOSet } = require('./UTXOSet');
const { hashObject } = require('../crypto/hash');

const MINING_REWARD = 50;

class Blockchain {
  constructor(minerAddress, difficulty = 1) {
    this.difficulty = difficulty;
    this.minerAddress = minerAddress;
    this.chain = [];
    this.mempool = [];
    this.utxoSet = new UTXOSet();

    const genesisTx = Transaction.coinbase(minerAddress, MINING_REWARD, 0);
    const genesisBlock = this.createBlock([genesisTx], '0');

    this.chain.push(genesisBlock);
    this.utxoSet.applyTransaction(genesisTx);
  }

  createBlock(transactions, previousHash) {
    const block = {
      index: this.chain.length,
      previousHash,
      timestamp: Date.now(),
      transactions,
      nonce: 0,
      difficulty: this.difficulty
    };

    block.hash = hashObject({
      index: block.index,
      previousHash: block.previousHash,
      timestamp: block.timestamp,
      txIds: transactions.map((t) => t.id),
      nonce: block.nonce,
      difficulty: block.difficulty
    });

    block.isValid = () => true;

    return block;
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addTransaction(tx) {
    this.mempool.push(tx);
  }

  minePendingTransactions(minerAddress = this.minerAddress) {
    const rewardTx = Transaction.coinbase(minerAddress, MINING_REWARD);
    const txs = [rewardTx, ...this.mempool];

    const previousHash = this.getLatestBlock().hash;
    const block = this.createBlock(txs, previousHash);

    txs.forEach((tx) => {
      this.utxoSet.applyTransaction(tx);
    });

    this.chain.push(block);
    this.mempool = [];
    return block;
  }

  getBalance(address) {
    return this.utxoSet.getBalance(address);
  }
}

module.exports = {
  Blockchain,
  MINING_REWARD
};