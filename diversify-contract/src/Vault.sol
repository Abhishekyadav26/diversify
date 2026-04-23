// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Vault is Ownable {

    // ── State ────────────────────────────────────────────────────────────

    IERC20 public immutable usdc;
    address public manager; // PortfolioManager contract

    mapping(address => uint256) public shares; // 1 share = 1 uUSDC for MVP
    uint256 public totalShares;

    // ── Events ───────────────────────────────────────────────────────────

    event SharesMinted(address indexed user, uint256 shares);
    event SharesBurned(address indexed user, uint256 shares);

    // ── Constructor ──────────────────────────────────────────────────────

    constructor(address _usdc) Ownable(msg.sender) {
        usdc = IERC20(_usdc);
    }

    // ── Setup ────────────────────────────────────────────────────────────

    /// @notice Set the authorized PortfolioManager after deployment.
    function setManager(address _manager) external onlyOwner {
        manager = _manager;
    }

    // ── Manager-only functions ───────────────────────────────────────────

    /// @notice Mint shares when user deposits. Called by PortfolioManager.
    function recordDeposit(address user, uint256 amount) external onlyManager {
        // 1:1 share minting for MVP
        shares[user] += amount;
        totalShares += amount;
        emit SharesMinted(user, amount);
    }

    /// @notice Release USDC back to user on withdrawal.
    function releaseWithdrawal(address user, uint256 amount) external onlyManager {
        require(shares[user] >= amount, "Insufficient shares");
        shares[user] -= amount;
        totalShares -= amount;

        usdc.transfer(user, amount);
        emit SharesBurned(user, amount);
    }

    // ── View ─────────────────────────────────────────────────────────────

    function getShares(address user) external view returns (uint256) {
        return shares[user];
    }

    // ── Modifiers ────────────────────────────────────────────────────────

    modifier onlyManager() {
        require(msg.sender == manager, "Only manager");
        _;
    }
}