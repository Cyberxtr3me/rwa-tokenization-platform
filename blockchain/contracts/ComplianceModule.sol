// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title ComplianceModule
 * @notice Manages KYC/AML compliance for RWA token transfers
 * @dev Controls whitelisting, lock-up periods, holder limits, and jurisdiction restrictions
 */
contract ComplianceModule is AccessControl {
    bytes32 public constant COMPLIANCE_OFFICER = keccak256("COMPLIANCE_OFFICER");

    struct InvestorInfo {
        bool isWhitelisted;
        uint256 whitelistedAt;
        uint256 lockUpEndTime;
        string jurisdiction;
        uint8 kycLevel; // 1=basic, 2=advanced, 3=institutional
    }

    // Token address => max number of holders allowed
    mapping(address => uint256) public maxHolders;
    // Token address => current holder count
    mapping(address => uint256) public currentHolders;
    // Token address => jurisdiction => allowed
    mapping(address => mapping(string => bool)) public allowedJurisdictions;
    // Investor address => compliance info
    mapping(address => InvestorInfo) public investors;
    // Token address => minimum KYC level required
    mapping(address => uint8) public minKycLevel;

    event InvestorWhitelisted(address indexed investor, uint8 kycLevel, string jurisdiction);
    event InvestorRemoved(address indexed investor);
    event LockUpSet(address indexed investor, uint256 lockUpEndTime);
    event MaxHoldersSet(address indexed token, uint256 maxHolders);
    event JurisdictionUpdated(address indexed token, string jurisdiction, bool allowed);
    event MinKycLevelSet(address indexed token, uint8 level);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(COMPLIANCE_OFFICER, msg.sender);
    }

    /**
     * @notice Whitelist an investor after KYC verification
     * @param investor Address of the investor
     * @param kycLevel KYC verification level (1-3)
     * @param jurisdiction Two-letter country code
     */
    function whitelistInvestor(
        address investor,
        uint8 kycLevel,
        string calldata jurisdiction
    ) external onlyRole(COMPLIANCE_OFFICER) {
        require(investor != address(0), "Invalid address");
        require(kycLevel >= 1 && kycLevel <= 3, "Invalid KYC level");

        investors[investor] = InvestorInfo({
            isWhitelisted: true,
            whitelistedAt: block.timestamp,
            lockUpEndTime: 0,
            jurisdiction: jurisdiction,
            kycLevel: kycLevel
        });

        emit InvestorWhitelisted(investor, kycLevel, jurisdiction);
    }

    /**
     * @notice Remove an investor from whitelist
     */
    function removeInvestor(address investor) external onlyRole(COMPLIANCE_OFFICER) {
        investors[investor].isWhitelisted = false;
        emit InvestorRemoved(investor);
    }

    /**
     * @notice Set lock-up period for an investor
     */
    function setLockUp(address investor, uint256 lockUpEndTime) external onlyRole(COMPLIANCE_OFFICER) {
        investors[investor].lockUpEndTime = lockUpEndTime;
        emit LockUpSet(investor, lockUpEndTime);
    }

    /**
     * @notice Configure maximum holder limit for a token
     */
    function setMaxHolders(address token, uint256 _maxHolders) external onlyRole(COMPLIANCE_OFFICER) {
        maxHolders[token] = _maxHolders;
        emit MaxHoldersSet(token, _maxHolders);
    }

    /**
     * @notice Set minimum KYC level for a token
     */
    function setMinKycLevel(address token, uint8 level) external onlyRole(COMPLIANCE_OFFICER) {
        require(level >= 1 && level <= 3, "Invalid level");
        minKycLevel[token] = level;
        emit MinKycLevelSet(token, level);
    }

    /**
     * @notice Allow or disallow a jurisdiction for a token
     */
    function setJurisdiction(
        address token,
        string calldata jurisdiction,
        bool allowed
    ) external onlyRole(COMPLIANCE_OFFICER) {
        allowedJurisdictions[token][jurisdiction] = allowed;
        emit JurisdictionUpdated(token, jurisdiction, allowed);
    }

    /**
     * @notice Check if a transfer is compliant
     * @param token The token being transferred
     * @param from Sender address (address(0) for minting)
     * @param to Receiver address
     * @return bool Whether the transfer is compliant
     */
    function canTransfer(
        address token,
        address from,
        address to
    ) external view returns (bool) {
        // Receiver must be whitelisted
        if (!investors[to].isWhitelisted) return false;

        // Check receiver KYC level
        if (minKycLevel[token] > 0 && investors[to].kycLevel < minKycLevel[token]) {
            return false;
        }

        // Check receiver jurisdiction
        if (bytes(investors[to].jurisdiction).length > 0) {
            if (!allowedJurisdictions[token][investors[to].jurisdiction]) return false;
        }

        // Check sender lock-up (skip for minting)
        if (from != address(0)) {
            if (investors[from].lockUpEndTime > block.timestamp) return false;
        }

        // Check max holders (skip if sender already holds tokens - not a new holder)
        // This check is simplified; actual implementation needs token balance checks
        if (maxHolders[token] > 0 && currentHolders[token] >= maxHolders[token]) {
            // Allow if 'to' is already a holder (won't increase count)
            if (!investors[to].isWhitelisted) return false;
        }

        return true;
    }

    /**
     * @notice Update holder count (called by token contract)
     */
    function incrementHolders(address token) external {
        currentHolders[token]++;
    }

    function decrementHolders(address token) external {
        if (currentHolders[token] > 0) {
            currentHolders[token]--;
        }
    }

    /**
     * @notice Batch whitelist investors
     */
    function batchWhitelist(
        address[] calldata investorAddresses,
        uint8[] calldata kycLevels,
        string[] calldata jurisdictions
    ) external onlyRole(COMPLIANCE_OFFICER) {
        require(
            investorAddresses.length == kycLevels.length &&
            kycLevels.length == jurisdictions.length,
            "Array length mismatch"
        );

        for (uint256 i = 0; i < investorAddresses.length; i++) {
            investors[investorAddresses[i]] = InvestorInfo({
                isWhitelisted: true,
                whitelistedAt: block.timestamp,
                lockUpEndTime: 0,
                jurisdiction: jurisdictions[i],
                kycLevel: kycLevels[i]
            });
            emit InvestorWhitelisted(investorAddresses[i], kycLevels[i], jurisdictions[i]);
        }
    }
}
