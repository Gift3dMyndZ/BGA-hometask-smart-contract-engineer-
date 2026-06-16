# Technical Note — Mapping UTXO Semantics to Solidity

This project uses an off-chain UTXO model where each transaction consumes earlier unspent outputs and creates new outputs. In Solidity, the equivalent approach would be to represent each UTXO as a struct keyed by a unique identifier such as `bytes32 utxoId = keccak256(abi.encode(txId, outputIndex))`. The contract would store the owner address, amount, and spent status for each UTXO.

A transfer function would accept references to existing UTXOs as inputs, verify that each is still unspent, confirm that the caller or recovered signer owns those UTXOs, and then mark them as spent while creating new outputs for the recipient and any change back to the sender. Signature validation could be implemented using `ecrecover` over a canonical transaction payload hash.

Double-spend protection maps naturally to a simple spent-state check on-chain: once an input UTXO is marked spent, any second attempt to consume it is rejected. Replay protection should be added using domain separation (for example chain ID, contract address, or EIP-712 typed data) so that signatures cannot be reused across environments.

A reentrancy-like analogue in this design is inconsistent state updates during spend processing. The mitigation is to apply all state changes internally first: validate inputs, mark them spent, then create outputs, and avoid any external calls inside transaction application logic. This preserves atomicity and prevents partially applied state transitions.

## Attack Scenarios and Mitigations

### Double-spend
An attacker attempts to spend the same UTXO twice.  
Mitigation: reject already-spent or nonexistent UTXO references; on-chain, enforce spent-state checks.

### Signature forgery
An attacker tries to spend another wallet’s output with a different key.  
Mitigation: verify signatures against the canonical transaction payload and enforce ownership checks.

### Replay attack
A valid signed transaction is reused in another context.  
Mitigation: add domain separation, chain ID, contract binding, or typed structured signing.

### Invalid outputs
An attacker creates zero-value or negative-value outputs.  
Mitigation: reject non-positive output amounts during validation.

### Duplicate inputs
A transaction references the same UTXO more than once.  
Mitigation: reject duplicate input references within a single transaction.