# 🚀 DeFi Diversify — AI-Powered On-Chain Portfolio Management

> Turn a 2-minute quiz into a diversified crypto portfolio — executed on-chain in one click.

---

## 🧠 Overview

**DeFi Diversify** is an AI-powered robo-advisor for crypto.

It converts user risk preferences into a fully on-chain portfolio using smart contracts.

- 🤖 AI decides allocation  
- ⚡ Smart contracts execute it trustlessly  
- 🏦 Vault issues shares for ownership  

---

## ✨ Features

- 🧠 AI-based portfolio allocation  
- ⚡ One-click investing  
- 🏦 On-chain vault system  
- 🔄 Rebalancing-ready architecture  
- 🌉 Cross-chain asset exposure (Initia)  

---

## 🏗️ Architecture

### 🔹 Smart Contracts

#### 1. PortfolioManager (Entry Point)
- Accepts deposit + allocation
- Validates weights
- Executes allocation

#### 2. Vault
- Holds funds
- Issues share tokens
- Handles withdrawals

#### 3. Rebalancer (Future Scope)
- Adjusts portfolio weights

---

## 📜 Smart Contract Code

### PortfolioManager.sol

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IVault {
    function deposit(address user) external payable returns (uint256 shares);
}

contract PortfolioManager {
    IVault public vault;

    struct Allocation {
        address token;
        uint256 weight; // basis points (10000 = 100%)
    }

    constructor(address _vault) {
        vault = IVault(_vault);
    }

    function deposit(Allocation[] calldata allocations) external payable {
        require(msg.value > 0, "No funds sent");

        uint256 totalWeight = 0;

        for (uint i = 0; i < allocations.length; i++) {
            totalWeight += allocations[i].weight;
        }

        require(totalWeight == 10000, "Invalid weights");

        // 🚧 MVP: skipping swap logic
        // In production: integrate DEX router here

        vault.deposit{value: msg.value}(msg.sender);
    }
}
