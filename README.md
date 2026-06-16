<div align="center">

  <img src="https://readme-typing-svg.herokuapp.com?font=Cinzel&weight=700&size=46&pause=2500&color=1E90FF&center=true&vCenter=true&width=900&lines=JOSHUA+WOLFE" />

  <br />

  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:0B1F3A,25:0F52BA,50:1E90FF,75:4682B4,100:0B1F3A&text=Blockchain%20Home%20Task&fontColor=ffffff&fontSize=34&fontAlignY=35&desc=Senior%20Smart%20Contract%20Engineer%20Submission&descAlignY=58&animation=fadeIn" />

  <p align="center">
    <img src="https://img.shields.io/badge/Role-Smart_Contract_Engineer-1E90FF?style=for-the-badge&logo=ethereum&logoColor=white" />
    <img src="https://img.shields.io/badge/Cryptography-ECDSA-0F52BA?style=for-the-badge" />
    <img src="https://img.shields.io/badge/Architecture-UTXO-1E90FF?style=for-the-badge" />
    <img src="https://img.shields.io/badge/Runtime-Node.js-4682B4?style=for-the-badge&logo=node.js&logoColor=white" />
  </p>

</div>

# Submission — Senior Smart Contract Engineer (Remote)

Completed by **Joshua Wolfe**

---

## Overview

This repository contains my **role-specific submission** for the **Senior Smart Contract Engineer (Remote)** path of the Blockchain Home Task.

This submission focuses on the areas most relevant to the role:

- Cryptography
- Transaction model
- Signature generation and verification
- UTXO tracking
- Wallet transaction creation and signing

---

## Scope Completed

This submission is scoped to the **Senior Smart Contract Engineer** role-specific path.

### Implemented files

- `src/crypto/hash.js`
- `src/crypto/keyPair.js`
- `src/core/Transaction.js`
- `src/core/UTXOSet.js`
- `src/core/Wallet.js`

### Supporting file updated

- `src/core/Blockchain.js`  
  Minimal support added to enable role-specific transaction signing and wallet verification flows.

---

## Role-Specific Verification

The following role-specific verification passes:

```bash
npm run test:smartcontract-role

This includes:

tests/unit/crypto/*
tests/unit/core/Transaction*.js
tests/unit/core/UTXOSet.test.js
tests/unit/core/Wallet.test.js
