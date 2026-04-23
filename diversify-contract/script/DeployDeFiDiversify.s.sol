// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Script.sol";
import "../src/Vault.sol";
import "../src/PortfolioManager.sol";

contract DeployDeFiDiversify is Script {

    // Initia EVM testnet bridged USDC address — replace with actual
    address constant USDC = 0xYourUSDCAddressHere;

    function run() external {
        vm.startBroadcast();

        // 1. Deploy Vault first
        Vault vault = new Vault(USDC);

        // 2. Deploy PortfolioManager, passing vault address
        PortfolioManager manager = new PortfolioManager(USDC, address(vault));

        // 3. Authorize the manager in the vault
        vault.setManager(address(manager));

        console.log("Vault deployed at:   ", address(vault));
        console.log("Manager deployed at: ", address(manager));

        vm.stopBroadcast();
    }
}