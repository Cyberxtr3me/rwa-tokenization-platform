// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "./ComplianceModule.sol";

/**
 * @title RWAToken
 * @notice ERC-20 security token representing economic rights over a real-world asset
 * @dev Integrates compliance checks on every transfer for regulatory adherence
 */
contract RWAToken is ERC20, ERC20Burnable, ERC20Pausable, AccessControl {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");

    /// @notice Reference to the compliance module for transfer restrictions
    ComplianceModule public complianceModule;

    /// @notice Maximum supply cap (set at deployment, immutable)
    uint256 public immutable maxSupply;

    /// @notice Unique project identifier
    string public projectId;

    /// @notice Type of underlying asset (e.g., "REAL_ESTATE", "DEBT", "EQUITY")
    string public assetType;

    /// @notice Type of economic right represented (e.g., "RENTAL_INCOME", "SALE_PARTICIPATION", "FIXED_YIELD")
    string public economicRightType;

    /// @notice IPFS hash of the white paper / offering document
    string public whitepaperURI;

    event WhitepaperUpdated(string newURI);
    event ComplianceModuleUpdated(address newModule);

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 maxSupply_,
        string memory projectId_,
        string memory assetType_,
        string memory economicRightType_,
        address complianceModule_,
        address admin_
    ) ERC20(name_, symbol_) {
        require(maxSupply_ > 0, "Max supply must be > 0");
        require(complianceModule_ != address(0), "Invalid compliance module");
        require(admin_ != address(0), "Invalid admin");

        maxSupply = maxSupply_;
        projectId = projectId_;
        assetType = assetType_;
        economicRightType = economicRightType_;
        complianceModule = ComplianceModule(complianceModule_);

        _grantRole(DEFAULT_ADMIN_ROLE, admin_);
        _grantRole(MINTER_ROLE, admin_);
        _grantRole(PAUSER_ROLE, admin_);
    }

    /**
     * @notice Mint new tokens (only to whitelisted addresses)
     * @param to Recipient address
     * @param amount Amount of tokens to mint
     */
    function mint(address to, uint256 amount) external onlyRole(MINTER_ROLE) {
        require(totalSupply() + amount <= maxSupply, "Exceeds max supply");
        require(
            complianceModule.canTransfer(address(this), address(0), to),
            "Recipient not compliant"
        );
        _mint(to, amount);
    }

    /**
     * @notice Pause all token transfers
     */
    function pause() external onlyRole(PAUSER_ROLE) {
        _pause();
    }

    /**
     * @notice Unpause token transfers
     */
    function unpause() external onlyRole(PAUSER_ROLE) {
        _unpause();
    }

    /**
     * @notice Update the whitepaper IPFS URI
     */
    function setWhitepaperURI(string calldata uri) external onlyRole(DEFAULT_ADMIN_ROLE) {
        whitepaperURI = uri;
        emit WhitepaperUpdated(uri);
    }

    /**
     * @notice Update the compliance module address
     */
    function setComplianceModule(address newModule) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newModule != address(0), "Invalid address");
        complianceModule = ComplianceModule(newModule);
        emit ComplianceModuleUpdated(newModule);
    }

    /**
     * @dev Override to enforce compliance on every transfer
     */
    function _update(
        address from,
        address to,
        uint256 value
    ) internal override(ERC20, ERC20Pausable) {
        // Skip compliance for burn operations (to == address(0))
        if (to != address(0) && from != address(0)) {
            require(
                complianceModule.canTransfer(address(this), from, to),
                "Transfer not compliant"
            );
        }
        super._update(from, to, value);
    }

    /**
     * @notice Returns token metadata as a struct-like tuple
     */
    function tokenMetadata()
        external
        view
        returns (
            string memory _projectId,
            string memory _assetType,
            string memory _economicRightType,
            uint256 _maxSupply,
            uint256 _totalSupply,
            string memory _whitepaperURI
        )
    {
        return (
            projectId,
            assetType,
            economicRightType,
            maxSupply,
            totalSupply(),
            whitepaperURI
        );
    }
}
