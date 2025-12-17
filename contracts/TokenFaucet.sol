// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

import "./Token.sol";

contract TokenFaucet is Ownable, Pausable, ReentrancyGuard {
    Token public token;

    uint256 public constant CLAIM_AMOUNT = 100 * 10 ** 18;
    uint256 public constant COOLDOWN = 24 hours;
    uint256 public constant LIFETIME_LIMIT = 1000 * 10 ** 18;

    mapping(address => uint256) public lastClaimAt;
    mapping(address => uint256) public totalClaimed;

    event TokensClaimed(address indexed user, uint256 amount, uint256 timestamp);
    event FaucetPaused(bool paused);

    constructor(address tokenAddress) Ownable(msg.sender) {
        token = Token(tokenAddress);
    }

    function requestTokens() external whenNotPaused nonReentrant {
        require(canClaim(msg.sender), "Cooldown period active");
        require(
            totalClaimed[msg.sender] + CLAIM_AMOUNT <= LIFETIME_LIMIT,
            "Lifetime limit reached"
        );

        lastClaimAt[msg.sender] = block.timestamp;
        totalClaimed[msg.sender] += CLAIM_AMOUNT;

        token.mint(msg.sender, CLAIM_AMOUNT);

        emit TokensClaimed(msg.sender, CLAIM_AMOUNT, block.timestamp);
    }

    function canClaim(address user) public view returns (bool) {
        if (lastClaimAt[user] == 0) return true;
        return block.timestamp >= lastClaimAt[user] + COOLDOWN;
    }

    function remainingAllowance(address user) external view returns (uint256) {
        if (totalClaimed[user] >= LIFETIME_LIMIT) {
            return 0;
        }
        return LIFETIME_LIMIT - totalClaimed[user];
    }

    function pause() external onlyOwner {
        _pause();
        emit FaucetPaused(true);
    }

    function unpause() external onlyOwner {
        _unpause();
        emit FaucetPaused(false);
    }

    function isPaused() external view returns (bool) {
        return paused();
    }
}
