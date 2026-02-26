// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title DividendDistributor
 * @notice Handles automated dividend/yield distribution to RWA token holders
 * @dev Supports both periodic (monthly) and event-based (asset sale) distributions
 *      Distributions are made in stablecoins (USDT/USDC)
 */
contract DividendDistributor is AccessControl, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR_ROLE");

    enum DistributionType { PERIODIC, EVENT_BASED }

    struct Distribution {
        uint256 id;
        address rwaToken;           // The RWA token for this distribution
        address paymentToken;       // Stablecoin used for payment (USDC/USDT)
        uint256 totalAmount;        // Total amount to distribute
        uint256 claimedAmount;      // Amount already claimed
        uint256 snapshotTotalSupply; // Token total supply at snapshot time
        uint256 createdAt;
        uint256 expiresAt;          // Deadline to claim (0 = no expiry)
        DistributionType distType;
        string description;         // e.g., "Alquiler Enero 2025" or "Venta Depto 3B"
        bool active;
    }

    /// @notice All distributions
    Distribution[] public distributions;

    /// @notice distribution ID => holder address => claimed amount
    mapping(uint256 => mapping(address => uint256)) public claimed;

    /// @notice distribution ID => holder address => token balance at snapshot
    mapping(uint256 => mapping(address => uint256)) public snapshots;

    /// @notice Whether snapshots have been recorded for a distribution
    mapping(uint256 => bool) public snapshotRecorded;

    /// @notice Accepted stablecoins for payment
    mapping(address => bool) public acceptedStablecoins;

    event DistributionCreated(
        uint256 indexed id,
        address indexed rwaToken,
        address paymentToken,
        uint256 totalAmount,
        DistributionType distType,
        string description
    );
    event DividendClaimed(uint256 indexed distributionId, address indexed holder, uint256 amount);
    event DistributionDeactivated(uint256 indexed id);
    event StablecoinUpdated(address token, bool accepted);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(DISTRIBUTOR_ROLE, msg.sender);
    }

    /**
     * @notice Add or remove an accepted stablecoin
     */
    function setAcceptedStablecoin(address token, bool accepted) external onlyRole(DEFAULT_ADMIN_ROLE) {
        acceptedStablecoins[token] = accepted;
        emit StablecoinUpdated(token, accepted);
    }

    struct CreateDistributionParams {
        address rwaToken;
        address paymentToken;
        uint256 totalAmount;
        uint256 expiresAt;
        DistributionType distType;
        string description;
        address[] holders;
        uint256[] balances;
        uint256 snapshotTotalSupply;
    }

    /**
     * @notice Create a new distribution round
     * @param params Struct containing all distribution parameters
     */
    function createDistribution(
        CreateDistributionParams calldata params
    ) external onlyRole(DISTRIBUTOR_ROLE) {
        require(acceptedStablecoins[params.paymentToken], "Stablecoin not accepted");
        require(params.totalAmount > 0, "Amount must be > 0");
        require(params.holders.length == params.balances.length, "Array mismatch");
        require(params.snapshotTotalSupply > 0, "Invalid total supply");

        // Transfer stablecoins to this contract
        IERC20(params.paymentToken).safeTransferFrom(msg.sender, address(this), params.totalAmount);

        uint256 distId = distributions.length;

        distributions.push(Distribution({
            id: distId,
            rwaToken: params.rwaToken,
            paymentToken: params.paymentToken,
            totalAmount: params.totalAmount,
            claimedAmount: 0,
            snapshotTotalSupply: params.snapshotTotalSupply,
            createdAt: block.timestamp,
            expiresAt: params.expiresAt,
            distType: params.distType,
            description: params.description,
            active: true
        }));

        // Record snapshot balances
        for (uint256 i = 0; i < params.holders.length; i++) {
            snapshots[distId][params.holders[i]] = params.balances[i];
        }
        snapshotRecorded[distId] = true;

        emit DistributionCreated(distId, params.rwaToken, params.paymentToken, params.totalAmount, params.distType, params.description);
    }

    /**
     * @notice Claim dividends for a specific distribution
     * @param distributionId The distribution to claim from
     */
    function claim(uint256 distributionId) external nonReentrant {
        Distribution storage dist = distributions[distributionId];
        require(dist.active, "Distribution not active");
        require(dist.expiresAt == 0 || block.timestamp <= dist.expiresAt, "Distribution expired");
        require(claimed[distributionId][msg.sender] == 0, "Already claimed");

        uint256 holderBalance = snapshots[distributionId][msg.sender];
        require(holderBalance > 0, "No tokens at snapshot");

        // Calculate pro-rata share: (holderBalance / totalSupply) * totalAmount
        uint256 payout = (holderBalance * dist.totalAmount) / dist.snapshotTotalSupply;
        require(payout > 0, "Payout too small");

        claimed[distributionId][msg.sender] = payout;
        dist.claimedAmount += payout;

        IERC20(dist.paymentToken).safeTransfer(msg.sender, payout);

        emit DividendClaimed(distributionId, msg.sender, payout);
    }

    /**
     * @notice Batch claim from multiple distributions
     */
    function batchClaim(uint256[] calldata distributionIds) external nonReentrant {
        for (uint256 i = 0; i < distributionIds.length; i++) {
            uint256 distId = distributionIds[i];
            Distribution storage dist = distributions[distId];

            if (!dist.active) continue;
            if (dist.expiresAt != 0 && block.timestamp > dist.expiresAt) continue;
            if (claimed[distId][msg.sender] != 0) continue;

            uint256 holderBalance = snapshots[distId][msg.sender];
            if (holderBalance == 0) continue;

            uint256 payout = (holderBalance * dist.totalAmount) / dist.snapshotTotalSupply;
            if (payout == 0) continue;

            claimed[distId][msg.sender] = payout;
            dist.claimedAmount += payout;

            IERC20(dist.paymentToken).safeTransfer(msg.sender, payout);

            emit DividendClaimed(distId, msg.sender, payout);
        }
    }

    /**
     * @notice Get claimable amount for a holder in a distribution
     */
    function getClaimableAmount(uint256 distributionId, address holder) external view returns (uint256) {
        Distribution storage dist = distributions[distributionId];
        if (!dist.active) return 0;
        if (dist.expiresAt != 0 && block.timestamp > dist.expiresAt) return 0;
        if (claimed[distributionId][holder] != 0) return 0;

        uint256 holderBalance = snapshots[distributionId][holder];
        if (holderBalance == 0) return 0;

        return (holderBalance * dist.totalAmount) / dist.snapshotTotalSupply;
    }

    /**
     * @notice Deactivate a distribution (admin only)
     */
    function deactivateDistribution(uint256 distributionId) external onlyRole(DEFAULT_ADMIN_ROLE) {
        distributions[distributionId].active = false;
        emit DistributionDeactivated(distributionId);
    }

    /**
     * @notice Recover unclaimed funds after expiry
     */
    function recoverUnclaimed(uint256 distributionId, address to) external onlyRole(DEFAULT_ADMIN_ROLE) {
        Distribution storage dist = distributions[distributionId];
        require(dist.expiresAt > 0 && block.timestamp > dist.expiresAt, "Not expired");

        uint256 unclaimed = dist.totalAmount - dist.claimedAmount;
        require(unclaimed > 0, "Nothing to recover");

        dist.active = false;
        IERC20(dist.paymentToken).safeTransfer(to, unclaimed);
    }

    /**
     * @notice Get total number of distributions
     */
    function getDistributionCount() external view returns (uint256) {
        return distributions.length;
    }

    /**
     * @notice Get distributions for a specific RWA token
     */
    function getDistributionsForToken(address rwaToken) external view returns (uint256[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < distributions.length; i++) {
            if (distributions[i].rwaToken == rwaToken) count++;
        }

        uint256[] memory result = new uint256[](count);
        uint256 idx = 0;
        for (uint256 i = 0; i < distributions.length; i++) {
            if (distributions[i].rwaToken == rwaToken) {
                result[idx++] = i;
            }
        }
        return result;
    }
}
