// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.24;

import {Script} from "forge-std/Script.sol";
import {MockUSDC} from "../src/MockUSDC.sol";

contract MockUSDCScript is Script {
    MockUSDC public erc20;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        erc20 = new MockUSDC();

        vm.stopBroadcast();
    }
}
