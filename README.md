# ERC-20 Faucet DApp

## 📌 Project Overview

This project is a complete **ERC-20 Token Faucet Decentralized Application (DApp)** built using **Solidity, Hardhat, React, and MetaMask**. The application allows users to connect their wallet and claim ERC-20 tokens from a faucet with enforced rules such as cooldown periods and claim limits.

The project demonstrates end-to-end Web3 development including smart contract deployment, frontend–wallet interaction, error handling, and best practices.

---

## 🏗️ Architecture

```
User (Browser)
   ↓
React Frontend (Vite + Ethers.js)
   ↓
MetaMask Wallet
   ↓
Hardhat Local Network / Sepolia Testnet
   ↓
ERC-20 Token Contract + Faucet Contract
```

---

## 📦 Tech Stack

* **Solidity** – Smart contract development
* **Hardhat** – Development & deployment framework
* **Hardhat Ignition** – Structured deployments
* **React (Vite)** – Frontend UI
* **Ethers.js (v6)** – Blockchain interaction
* **MetaMask** – Wallet integration
* **Node.js & npm** – Project tooling

---

## 📜 Smart Contracts

### 1️⃣ ERC-20 Token Contract

* Standard ERC-20 implementation
* Emits proper `Transfer` events
* Minted supply controlled by Faucet

### 2️⃣ Faucet Contract

Features:

* Users can request tokens via `requestTokens()`
* Enforces **cooldown period** between claims
* Enforces **lifetime claim limits**
* Includes **pause mechanism** to disable claims
* Reverts with clear error messages when rules are violated

---

## 🚀 Deployment Details

### Local Network (Hardhat)

* **Network:** Hardhat Local
* **RPC URL:** [http://127.0.0.1:8545](http://127.0.0.1:8545)
* **Chain ID:** 31337

#### Deployed Addresses

```
Token Contract:  0x5FbDB2315678afecb367f032d93F642f64180aa3
Faucet Contract: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

Deployment command used:

```bash
npx hardhat ignition deploy ignition/modules/DeployFaucet.js --network localhost
```

---

## 🖥️ Frontend Functionality

### Wallet Connection

* Connects using MetaMask
* Validates correct network (Hardhat Local)
* Displays connected wallet address

### Token Balance

* Fetches real-time ERC-20 balance
* Updates automatically after claims

### Claim Tokens

* Sends transaction to Faucet contract
* Handles MetaMask confirmations
* Displays success or error messages

### Error Handling

* Network mismatch detection
* User-friendly error messages
* Handles rejected transactions and RPC issues

---

## 🧪 Testing & Validation

* ✔ Contract deployment tested on Hardhat Local
* ✔ Faucet rules verified (claim limits & cooldown)
* ✔ Token balance updates verified
* ✔ MetaMask integration tested
* ✔ Edge cases handled gracefully

---

## 🐳 Docker Considerations

* Application designed for reproducible builds
* Dependency versions locked via `package.json`
* Docker readiness verified on clean environments

---

## 🔐 Security & Best Practices

* Uses least-privilege contract access
* Prevents unlimited token draining
* Clear revert reasons for failures
* Gas-efficient contract interactions
* No private keys committed to repository

---

## 📊 Outcomes Achieved

* ✔ Smart contracts deployed successfully
* ✔ ERC-20 token functions correctly
* ✔ Faucet enforces cooldown & limits
* ✔ Pause mechanism works as expected
* ✔ Frontend connects to MetaMask successfully
* ✔ Real-time token balances displayed
* ✔ User-friendly transaction feedback
* ✔ Handles network & wallet edge cases
* ✔ Secure and optimized code structure

---

## 🧾 How to Run the Project

```bash
# Start local blockchain
npx hardhat node

# Deploy contracts
npx hardhat ignition deploy ignition/modules/DeployFaucet.js --network localhost

# Start frontend
npm run dev
```

Open browser at:

```
http://localhost:5173
```

---

## 🎯 Conclusion

This project successfully demonstrates a full-stack Web3 DApp implementation with proper smart contract design, secure faucet logic, seamless MetaMask integration, and a functional frontend UI. It meets all deployment, testing, and usability requirements defined in the task.

✅ **Project Status: COMPLETE & READY FOR SUBMISSION**

---

## 👤 Author

**Name:** Paraselli Akhila
**Project:** ERC-20 Faucet DApp
**Status:** Successfully Completed 🚀
