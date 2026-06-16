# Architecture

## Transaction lifecycle: wallet → mempool → block → UTXO set
A wallet creates a transaction by selecting enough UTXOs owned by the sender address to fund a payment. Each selected UTXO becomes an input referencing a prior transaction output. The wallet builds outputs for the recipient and, if necessary, a change output back to the sender, then signs the transaction payload for each input using the sender’s private key.

After validation, the transaction enters the mempool. When a block is mined, the block includes a coinbase reward transaction plus valid pending transactions from the mempool. Once that block is accepted, the UTXO set is updated: consumed inputs are removed and all new outputs become fresh UTXOs.

## Proof of Work and difficulty
Blocks are mined by repeatedly hashing block data until the resulting hash satisfies the configured difficulty target (for example, enough leading zeroes). Difficulty adjustment can be implemented by comparing expected block production time to actual block production time over a window of blocks, increasing or decreasing difficulty to keep block times stable.

## P2P canonical chain selection
Nodes exchange blockchain data over WebSockets. When a node receives a peer chain, it validates the candidate chain and compares it to the local chain. If the peer chain is valid and longer, the local node adopts it as the canonical chain.