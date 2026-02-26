// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title SPVRegistry
 * @notice On-chain registry linking RWA tokens to their legal structures (SPV/Fideicomiso)
 * @dev Provides transparency by mapping tokens to legal entities and storing document hashes
 */
contract SPVRegistry is AccessControl {
    bytes32 public constant REGISTRAR_ROLE = keccak256("REGISTRAR_ROLE");

    struct LegalEntity {
        string entityName;          // e.g., "Fideicomiso Torre Palermo"
        string entityType;          // "FIDEICOMISO", "SPV", "TRUST"
        string jurisdiction;        // "AR", "US", "BR"
        string registrationNumber;  // Legal registration/tax ID
        address tokenAddress;       // Associated RWA token
        address administrator;      // Trustee/administrator address
        string[] documentHashes;    // IPFS hashes of legal documents
        uint256 registeredAt;
        bool active;
    }

    struct AuditEntry {
        uint256 timestamp;
        address actor;
        string action;
        string details;
    }

    /// @notice Token address => Legal entity info
    mapping(address => LegalEntity) public entities;

    /// @notice Token address => audit trail
    mapping(address => AuditEntry[]) public auditTrail;

    /// @notice All registered token addresses
    address[] public registeredTokens;

    /// @notice Administrator address => list of tokens they manage
    mapping(address => address[]) public administratorTokens;

    event EntityRegistered(address indexed token, string entityName, string entityType, address administrator);
    event EntityUpdated(address indexed token, string field, string newValue);
    event DocumentAdded(address indexed token, string ipfsHash, string documentType);
    event AdministratorChanged(address indexed token, address oldAdmin, address newAdmin);
    event EntityDeactivated(address indexed token);
    event AuditEntryAdded(address indexed token, string action);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(REGISTRAR_ROLE, msg.sender);
    }

    /**
     * @notice Register a new legal entity linked to a token
     */
    function registerEntity(
        address tokenAddress,
        string calldata entityName,
        string calldata entityType,
        string calldata jurisdiction,
        string calldata registrationNumber,
        address administrator
    ) external onlyRole(REGISTRAR_ROLE) {
        require(tokenAddress != address(0), "Invalid token address");
        require(administrator != address(0), "Invalid administrator");
        require(entities[tokenAddress].registeredAt == 0, "Entity already registered");

        entities[tokenAddress] = LegalEntity({
            entityName: entityName,
            entityType: entityType,
            jurisdiction: jurisdiction,
            registrationNumber: registrationNumber,
            tokenAddress: tokenAddress,
            administrator: administrator,
            documentHashes: new string[](0),
            registeredAt: block.timestamp,
            active: true
        });

        registeredTokens.push(tokenAddress);
        administratorTokens[administrator].push(tokenAddress);

        _addAudit(tokenAddress, msg.sender, "REGISTER", "Entity registered");

        emit EntityRegistered(tokenAddress, entityName, entityType, administrator);
    }

    /**
     * @notice Add a legal document to an entity (IPFS hash)
     * @param tokenAddress The associated token
     * @param ipfsHash IPFS content hash of the document
     * @param documentType Description (e.g., "CONTRATO_FIDEICOMISO", "ESCRITURA", "BALANCE")
     */
    function addDocument(
        address tokenAddress,
        string calldata ipfsHash,
        string calldata documentType
    ) external onlyRole(REGISTRAR_ROLE) {
        require(entities[tokenAddress].active, "Entity not active");
        require(bytes(ipfsHash).length > 0, "Empty hash");

        entities[tokenAddress].documentHashes.push(ipfsHash);

        _addAudit(tokenAddress, msg.sender, "ADD_DOCUMENT", documentType);

        emit DocumentAdded(tokenAddress, ipfsHash, documentType);
    }

    /**
     * @notice Change the administrator/trustee of an entity
     */
    function changeAdministrator(
        address tokenAddress,
        address newAdministrator
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(entities[tokenAddress].active, "Entity not active");
        require(newAdministrator != address(0), "Invalid address");

        address oldAdmin = entities[tokenAddress].administrator;
        entities[tokenAddress].administrator = newAdministrator;

        administratorTokens[newAdministrator].push(tokenAddress);

        _addAudit(tokenAddress, msg.sender, "CHANGE_ADMIN",
            string(abi.encodePacked("From: ", _toAsciiString(oldAdmin))));

        emit AdministratorChanged(tokenAddress, oldAdmin, newAdministrator);
    }

    /**
     * @notice Deactivate an entity (e.g., project completed or dissolved)
     */
    function deactivateEntity(address tokenAddress) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(entities[tokenAddress].active, "Already inactive");
        entities[tokenAddress].active = false;

        _addAudit(tokenAddress, msg.sender, "DEACTIVATE", "Entity deactivated");

        emit EntityDeactivated(tokenAddress);
    }

    // --- View functions ---

    function getDocuments(address tokenAddress) external view returns (string[] memory) {
        return entities[tokenAddress].documentHashes;
    }

    function getDocumentCount(address tokenAddress) external view returns (uint256) {
        return entities[tokenAddress].documentHashes.length;
    }

    function getAuditTrail(address tokenAddress) external view returns (AuditEntry[] memory) {
        return auditTrail[tokenAddress];
    }

    function getRegisteredTokenCount() external view returns (uint256) {
        return registeredTokens.length;
    }

    function getAllRegisteredTokens() external view returns (address[] memory) {
        return registeredTokens;
    }

    function getAdministratorTokens(address admin) external view returns (address[] memory) {
        return administratorTokens[admin];
    }

    function isEntityActive(address tokenAddress) external view returns (bool) {
        return entities[tokenAddress].active;
    }

    // --- Internal ---

    function _addAudit(address token, address actor, string memory action, string memory details) internal {
        auditTrail[token].push(AuditEntry({
            timestamp: block.timestamp,
            actor: actor,
            action: action,
            details: details
        }));
        emit AuditEntryAdded(token, action);
    }

    function _toAsciiString(address x) internal pure returns (string memory) {
        bytes memory s = new bytes(42);
        s[0] = "0";
        s[1] = "x";
        for (uint256 i = 0; i < 20; i++) {
            bytes1 b = bytes1(uint8(uint256(uint160(x)) / (2 ** (8 * (19 - i)))));
            bytes1 hi = bytes1(uint8(b) / 16);
            bytes1 lo = bytes1(uint8(b) - 16 * uint8(hi));
            s[2 + 2 * i] = _char(hi);
            s[3 + 2 * i] = _char(lo);
        }
        return string(s);
    }

    function _char(bytes1 b) internal pure returns (bytes1 c) {
        if (uint8(b) < 10) return bytes1(uint8(b) + 0x30);
        else return bytes1(uint8(b) + 0x57);
    }
}
