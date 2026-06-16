<div align="center">

  <img src="https://readme-typing-svg.herokuapp.com?font=Cinzel&weight=700&size=46&pause=2500&color=1E90FF&center=true&vCenter=true&width=900&lines=JOSHUA+WOLFE" />

  <br />

<img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:0B1F3A,25:0F52BA,50:1E90FF,75:4682B4,100:0B1F3A&text=Blockchain%20Home%20Task&fontColor=ffffff&fontSize=34&fontAlignY=35&desc=Senior%20Smart%20Contract%20Engineer%20Submission&descAlignY=58&animation=fadeIn" />

<br />

<img src="https://img.shields.io/badge/Role-Smart_Contract_Engineer-1E90FF?style=for-the-badge&logo=ethereum&logoColor=white" />
<img src="https://img.shields.io/badge/Cryptography-ECDSA-0F52BA?style=for-the-badge" />
<img src="https://img.shields.io/badge/Architecture-UTXO-1E90FF?style=for-the-badge" />
<img src="https://img.shields.io/badge/Runtime-Node.js-4682B4?style=for-the-badge&logo=node.js&logoColor=white" />

</div>

---

# Senior Smart Contract Engineer (Remote)

**Completed by Joshua Wolfe**

## Overview

This repository contains my role-specific submission for the **Senior Smart Contract Engineer (Remote)** path of the Blockchain Home Task.

The implementation focuses on:

* Cryptography
* Transaction architecture
* Signature generation and verification
* UTXO tracking
* Wallet transaction construction and signing

---

# Scope Completed

This submission is scoped specifically to the **Senior Smart Contract Engineer** role path.

## Implemented Files

```text
src/crypto/hash.js
src/crypto/keyPair.js
src/core/Transaction.js
src/core/UTXOSet.js
src/core/Wallet.js
```

## Supporting File Updated

```text
src/core/Blockchain.js
```

Minimal support was added to enable role-specific transaction signing and wallet verification workflows.

---

# Verification

The following verification suite passes successfully:

```bash
npm run test:smartcontract-role
```

### Included Test Coverage

```text
tests/unit/crypto/*
tests/unit/core/Transaction*.js
tests/unit/core/UTXOSet.test.js
tests/unit/core/Wallet.test.js
```

---

# Setup

## Install Dependencies

```bash
npm install
```

## Run Role-Specific Verification

```bash
npm run test:smartcontract-role
```

## Clean Verification

```bash
rm -rf node_modules
npm install
npm run test:smartcontract-role
```

---

# Documentation Included

```text
ARCHITECTURE.md
candidate/TECHNICAL_NOTE.md
```

---

# What Was Implemented

## 1. Cryptography

### Features

* SHA-256 hashing
* Deterministic object hashing
* Difficulty validation
* ECDSA secp256k1 key generation
* Digital signing and verification
* Stable public-key fingerprinting

### Files

```text
src/crypto/hash.js
src/crypto/keyPair.js
```

---

## 2. Transaction Model

### Features

* Inputs, outputs, timestamps, and IDs
* Deterministic transaction ID generation
* Coinbase transaction support
* Serialization and deserialization
* Signing and verification workflow
* Coinbase signing restrictions
* Insufficient balance handling

### File

```text
src/core/Transaction.js
```

---

## 3. UTXO Set

### Features

* Add / remove UTXOs
* UTXO lookup
* Applying confirmed transactions
* Address balance queries
* Address-based filtering
* Deep cloning support
* JSON serialization support

### File

```text
src/core/UTXOSet.js
```

---

## 4. Wallet

### Features

* Wallet key generation
* Deterministic address derivation
* Signed transaction creation
* UTXO-funded transfers
* Public key exposure for verification

### File

```text
src/core/Wallet.js
```

---

# Architecture Notes

See:

```text
ARCHITECTURE.md
```

Topics covered:

* Wallet → Mempool → Block → UTXO lifecycle
* Proof-of-Work flow
* Difficulty adjustment concepts
* Canonical chain selection
* P2P synchronization concepts

---

# Smart Contract Engineering Technical Note

See:

```text
candidate/TECHNICAL_NOTE.md
```

Topics covered:

* Mapping the off-chain UTXO model to Solidity
* On-chain UTXO representation
* Signature verification considerations
* Double-spend protection
* Replay attack prevention
* Duplicate input mitigation
* Malformed output validation
* Reentrancy-like spend-processing concerns

---

# Security Considerations

This implementation includes reasoning and protections around:

* Signature verification
* Deterministic signing payloads
* Duplicate input prevention
* Invalid output rejection
* UTXO ownership enforcement
* Off-chain double-spend mitigation
* Replay protection strategies
* Transaction integrity validation

---

# Project Structure

```text
src/
├── crypto/
│   ├── hash.js
│   └── keyPair.js
│
├── core/
│   ├── Blockchain.js
│   ├── Transaction.js
│   ├── UTXOSet.js
│   └── Wallet.js
│
├── network/
├── storage/
└── api/

tests/

candidate/
└── TECHNICAL_NOTE.md

ARCHITECTURE.md
README.md
```

---

# Quick Commands

## Install

```bash
npm install
```

## Run Verification

```bash
npm run test:smartcontract-role
```

## Clean Verification

```bash
rm -rf node_modules
npm install
npm run test:smartcontract-role
```

---

# GitHub Stats

<div align="center">

<img height="170" src="https://github-readme-stats.vercel.app/api?username=Gift3dMyndZ&show_icons=true&theme=tokyonight&hide_border=true" />

<img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Gift3dMyndZ&layout=compact&theme=tokyonight&hide_border=true" />

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=120&color=0:0B1F3A,50:1E90FF,100:0B1F3A" />

</div>
