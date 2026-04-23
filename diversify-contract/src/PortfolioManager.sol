// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./Vault.sol";

contract PortfolioManager is Ownable {

    // ── Types ────────────────────────────────────────────────────────────

    struct Allocation {
        address token;   // ERC20 token address (BTC, ETH, INIT bridged tokens)
        uint16 weightBps; // basis points, must sum to 10_000
    }

    struct Portfolio {
        Allocation[] allocations;
        uint256 depositedUsdc;
        uint256 createdAt;
    }

    // ── State ────────────────────────────────────────────────────────────

    IERC20 public immutable usdc;
    Vault public immutable vault;

    mapping(address => Portfolio) private portfolios;

    // ── Events ───────────────────────────────────────────────────────────

    event Deposited(address indexed user, uint256 amount, uint256 timestamp);
    event Withdrawn(address indexed user, uint256 amount);

    // ── Constructor ──────────────────────────────────────────────────────

    constructor(address _usdc, address _vault) Ownable(msg.sender) {
        usdc = IERC20(_usdc);
        vault = Vault(_vault);
    }

    // ── External functions ───────────────────────────────────────────────

    /// @notice Called by frontend with AI-generated weights.
    /// @param allocations Array of token + weight pairs from AI backend.
    /// @param amount USDC amount to deposit (in 6-decimal units).
    function deposit(
        Allocation[] calldata allocations,
        uint256 amount
    ) external {
        require(amount > 0, "Amount must be > 0");
        _validateWeights(allocations);

        // Pull USDC from user
        usdc.transferFrom(msg.sender, address(vault), amount);

        // Record portfolio
        Portfolio storage p = portfolios[msg.sender];
        delete p.allocations;
        for (uint i = 0; i < allocations.length; i++) {
            p.allocations.push(allocations[i]);
        }
        p.depositedUsdc = amount;
        p.createdAt = block.timestamp;

        // Notify vault to record shares
        vault.recordDeposit(msg.sender, amount);

        emit Deposited(msg.sender, amount, block.timestamp);
    }

    /// @notice User withdraws their full position.
    function withdraw() external {
        Portfolio storage p = portfolios[msg.sender];
        require(p.depositedUsdc > 0, "No active portfolio");

        uint256 amount = p.depositedUsdc;
        delete portfolios[msg.sender];

        vault.releaseWithdrawal(msg.sender, amount);

        emit Withdrawn(msg.sender, amount);
    }

    /// @notice Read a user's portfolio.
    function getPortfolio(address user)
        external
        view
        returns (Allocation[] memory allocations, uint256 depositedUsdc, uint256 createdAt)
    {
        Portfolio storage p = portfolios[user];
        return (p.allocations, p.depositedUsdc, p.createdAt);
    }

    // ── Internal ─────────────────────────────────────────────────────────

    function _validateWeights(Allocation[] calldata allocations) internal pure {
        require(allocations.length > 0, "Empty allocations");
        uint256 total = 0;
        for (uint i = 0; i < allocations.length; i++) {
            require(allocations[i].token != address(0), "Invalid token");
            require(allocations[i].weightBps > 0, "Weight must be > 0");
            total += allocations[i].weightBps;
        }
        require(total == 10_000, "Weights must sum to 10000 bps");
    }
}