// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "./RWAToken.sol";
import "./ComplianceModule.sol";

/**
 * @title RWATokenFactory
 * @notice Factory contract for deploying new RWA project tokens
 * @dev Maintains a registry of all deployed tokens and controls deployment access
 */
contract RWATokenFactory is AccessControl {
    bytes32 public constant DEPLOYER_ROLE = keccak256("DEPLOYER_ROLE");

    /// @notice Shared compliance module for all tokens
    ComplianceModule public complianceModule;

    /// @notice Array of all deployed token addresses
    address[] public deployedTokens;

    /// @notice Mapping from project ID to token address
    mapping(string => address) public projectTokens;

    /// @notice Mapping to check if an address is a valid deployed token
    mapping(address => bool) public isDeployedToken;

    event TokenDeployed(
        address indexed tokenAddress,
        string projectId,
        string name,
        string symbol,
        uint256 maxSupply,
        string assetType,
        string economicRightType,
        address admin
    );

    event ComplianceModuleUpdated(address newModule);

    constructor(address complianceModule_) {
        require(complianceModule_ != address(0), "Invalid compliance module");
        complianceModule = ComplianceModule(complianceModule_);

        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(DEPLOYER_ROLE, msg.sender);
    }

    /**
     * @notice Deploy a new RWA token for a project
     * @param name_ Token name (e.g., "Torre Palermo - Depto Venta")
     * @param symbol_ Token symbol (e.g., "TPAL")
     * @param maxSupply_ Maximum token supply
     * @param projectId_ Unique project identifier
     * @param assetType_ Asset type classification
     * @param economicRightType_ Type of economic right
     * @param admin_ Admin address for the new token
     * @return tokenAddress The address of the newly deployed token
     */
    function deployToken(
        string calldata name_,
        string calldata symbol_,
        uint256 maxSupply_,
        string calldata projectId_,
        string calldata assetType_,
        string calldata economicRightType_,
        address admin_
    ) external onlyRole(DEPLOYER_ROLE) returns (address tokenAddress) {
        require(projectTokens[projectId_] == address(0), "Project token already exists");
        require(bytes(projectId_).length > 0, "Empty project ID");

        RWAToken token = new RWAToken(
            name_,
            symbol_,
            maxSupply_,
            projectId_,
            assetType_,
            economicRightType_,
            address(complianceModule),
            admin_
        );

        tokenAddress = address(token);
        deployedTokens.push(tokenAddress);
        projectTokens[projectId_] = tokenAddress;
        isDeployedToken[tokenAddress] = true;

        emit TokenDeployed(
            tokenAddress,
            projectId_,
            name_,
            symbol_,
            maxSupply_,
            assetType_,
            economicRightType_,
            admin_
        );

        return tokenAddress;
    }

    /**
     * @notice Get the total number of deployed tokens
     */
    function getDeployedTokenCount() external view returns (uint256) {
        return deployedTokens.length;
    }

    /**
     * @notice Get all deployed token addresses
     */
    function getAllDeployedTokens() external view returns (address[] memory) {
        return deployedTokens;
    }

    /**
     * @notice Get a paginated list of deployed tokens
     * @param offset Starting index
     * @param limit Number of tokens to return
     */
    function getDeployedTokensPaginated(
        uint256 offset,
        uint256 limit
    ) external view returns (address[] memory tokens) {
        uint256 total = deployedTokens.length;
        if (offset >= total) return new address[](0);

        uint256 end = offset + limit;
        if (end > total) end = total;
        uint256 count = end - offset;

        tokens = new address[](count);
        for (uint256 i = 0; i < count; i++) {
            tokens[i] = deployedTokens[offset + i];
        }
        return tokens;
    }

    /**
     * @notice Update the compliance module for future deployments
     */
    function setComplianceModule(address newModule) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newModule != address(0), "Invalid address");
        complianceModule = ComplianceModule(newModule);
        emit ComplianceModuleUpdated(newModule);
    }
}
