// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.24;

import {Test, console} from "forge-std/Test.sol";
import {MockUSDC} from "../src/MockUSDC.sol";

contract MockUSDCTest is Test {
    MockUSDC public usdc;

    function setUp() public {
        usdc = new MockUSDC();
    }

    function test_faucet() public {
        address alice = address(1);
        uint256 amount = 1000 * 10**6;
        usdc.faucet(alice, amount);
        assertEq(usdc.balanceOf(alice), amount);
    }

    function test_decimals() public view {
        assertEq(usdc.decimals(), 6);
    }
}
