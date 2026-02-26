// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./ComplianceModule.sol";

/**
 * @title Marketplace
 * @notice Secondary market for P2P trading of RWA tokens
 * @dev Order book-based trading with compliance checks and platform fees
 */
contract Marketplace is AccessControl, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");

    enum OrderType { SELL, BUY }
    enum OrderStatus { ACTIVE, FILLED, CANCELLED, PARTIALLY_FILLED }

    struct Order {
        uint256 id;
        address creator;
        address rwaToken;       // The RWA token being traded
        address paymentToken;   // Stablecoin for payment
        OrderType orderType;
        uint256 tokenAmount;    // Amount of RWA tokens
        uint256 filledAmount;   // Amount already filled
        uint256 pricePerToken;  // Price in payment token per RWA token (18 decimals)
        uint256 createdAt;
        uint256 expiresAt;      // 0 = no expiry
        OrderStatus status;
    }

    /// @notice Compliance module reference
    ComplianceModule public complianceModule;

    /// @notice Platform fee in basis points (e.g., 250 = 2.5%)
    uint256 public platformFeeBps;

    /// @notice Maximum fee cap (5%)
    uint256 public constant MAX_FEE_BPS = 500;

    /// @notice Fee collector address
    address public feeCollector;

    /// @notice All orders
    Order[] public orders;

    /// @notice Token address => whether it's listed for trading
    mapping(address => bool) public listedTokens;

    /// @notice Accepted payment tokens
    mapping(address => bool) public acceptedPaymentTokens;

    /// @notice User address => array of order IDs
    mapping(address => uint256[]) public userOrders;

    /// @notice Total fees collected per payment token
    mapping(address => uint256) public totalFeesCollected;

    event OrderCreated(
        uint256 indexed orderId,
        address indexed creator,
        address indexed rwaToken,
        OrderType orderType,
        uint256 tokenAmount,
        uint256 pricePerToken
    );
    event OrderFilled(uint256 indexed orderId, address indexed filler, uint256 amount, uint256 totalCost);
    event OrderCancelled(uint256 indexed orderId);
    event TokenListed(address indexed token, bool listed);
    event FeeUpdated(uint256 newFeeBps);

    constructor(
        address complianceModule_,
        address feeCollector_,
        uint256 platformFeeBps_
    ) {
        require(complianceModule_ != address(0), "Invalid compliance module");
        require(feeCollector_ != address(0), "Invalid fee collector");
        require(platformFeeBps_ <= MAX_FEE_BPS, "Fee too high");

        complianceModule = ComplianceModule(complianceModule_);
        feeCollector = feeCollector_;
        platformFeeBps = platformFeeBps_;

        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(OPERATOR_ROLE, msg.sender);
    }

    /**
     * @notice Create a sell order
     * @param rwaToken The RWA token to sell
     * @param paymentToken Stablecoin for payment
     * @param tokenAmount Amount of RWA tokens to sell
     * @param pricePerToken Price per token in payment token units
     * @param expiresAt Order expiration timestamp (0 = no expiry)
     */
    function createSellOrder(
        address rwaToken,
        address paymentToken,
        uint256 tokenAmount,
        uint256 pricePerToken,
        uint256 expiresAt
    ) external nonReentrant returns (uint256 orderId) {
        require(listedTokens[rwaToken], "Token not listed");
        require(acceptedPaymentTokens[paymentToken], "Payment token not accepted");
        require(tokenAmount > 0, "Amount must be > 0");
        require(pricePerToken > 0, "Price must be > 0");

        // Transfer RWA tokens to escrow
        IERC20(rwaToken).safeTransferFrom(msg.sender, address(this), tokenAmount);

        orderId = orders.length;
        orders.push(Order({
            id: orderId,
            creator: msg.sender,
            rwaToken: rwaToken,
            paymentToken: paymentToken,
            orderType: OrderType.SELL,
            tokenAmount: tokenAmount,
            filledAmount: 0,
            pricePerToken: pricePerToken,
            createdAt: block.timestamp,
            expiresAt: expiresAt,
            status: OrderStatus.ACTIVE
        }));

        userOrders[msg.sender].push(orderId);

        emit OrderCreated(orderId, msg.sender, rwaToken, OrderType.SELL, tokenAmount, pricePerToken);
    }

    /**
     * @notice Create a buy order
     */
    function createBuyOrder(
        address rwaToken,
        address paymentToken,
        uint256 tokenAmount,
        uint256 pricePerToken,
        uint256 expiresAt
    ) external nonReentrant returns (uint256 orderId) {
        require(listedTokens[rwaToken], "Token not listed");
        require(acceptedPaymentTokens[paymentToken], "Payment token not accepted");
        require(tokenAmount > 0 && pricePerToken > 0, "Invalid amounts");

        // Escrow payment tokens
        uint256 totalCost = (tokenAmount * pricePerToken) / 1e18;
        IERC20(paymentToken).safeTransferFrom(msg.sender, address(this), totalCost);

        orderId = orders.length;
        orders.push(Order({
            id: orderId,
            creator: msg.sender,
            rwaToken: rwaToken,
            paymentToken: paymentToken,
            orderType: OrderType.BUY,
            tokenAmount: tokenAmount,
            filledAmount: 0,
            pricePerToken: pricePerToken,
            createdAt: block.timestamp,
            expiresAt: expiresAt,
            status: OrderStatus.ACTIVE
        }));

        userOrders[msg.sender].push(orderId);

        emit OrderCreated(orderId, msg.sender, rwaToken, OrderType.BUY, tokenAmount, pricePerToken);
    }

    /**
     * @notice Fill a sell order (buy tokens)
     * @param orderId The order to fill
     * @param amount Amount of RWA tokens to buy
     */
    function fillSellOrder(uint256 orderId, uint256 amount) external nonReentrant {
        Order storage order = orders[orderId];
        require(order.status == OrderStatus.ACTIVE || order.status == OrderStatus.PARTIALLY_FILLED, "Order not active");
        require(order.orderType == OrderType.SELL, "Not a sell order");
        require(order.expiresAt == 0 || block.timestamp <= order.expiresAt, "Order expired");

        uint256 available = order.tokenAmount - order.filledAmount;
        require(amount > 0 && amount <= available, "Invalid amount");

        // Compliance check: buyer must be whitelisted
        require(
            complianceModule.canTransfer(order.rwaToken, order.creator, msg.sender),
            "Buyer not compliant"
        );

        uint256 totalCost = (amount * order.pricePerToken) / 1e18;
        uint256 fee = (totalCost * platformFeeBps) / 10000;
        uint256 sellerProceeds = totalCost - fee;

        // Buyer pays
        IERC20(order.paymentToken).safeTransferFrom(msg.sender, address(this), totalCost);

        // Distribute: seller gets proceeds, platform gets fee
        IERC20(order.paymentToken).safeTransfer(order.creator, sellerProceeds);
        if (fee > 0) {
            IERC20(order.paymentToken).safeTransfer(feeCollector, fee);
            totalFeesCollected[order.paymentToken] += fee;
        }

        // Transfer RWA tokens from escrow to buyer
        IERC20(order.rwaToken).safeTransfer(msg.sender, amount);

        order.filledAmount += amount;
        order.status = (order.filledAmount == order.tokenAmount)
            ? OrderStatus.FILLED
            : OrderStatus.PARTIALLY_FILLED;

        emit OrderFilled(orderId, msg.sender, amount, totalCost);
    }

    /**
     * @notice Fill a buy order (sell tokens to buyer)
     */
    function fillBuyOrder(uint256 orderId, uint256 amount) external nonReentrant {
        Order storage order = orders[orderId];
        require(order.status == OrderStatus.ACTIVE || order.status == OrderStatus.PARTIALLY_FILLED, "Order not active");
        require(order.orderType == OrderType.BUY, "Not a buy order");
        require(order.expiresAt == 0 || block.timestamp <= order.expiresAt, "Order expired");

        uint256 available = order.tokenAmount - order.filledAmount;
        require(amount > 0 && amount <= available, "Invalid amount");

        // Compliance check
        require(
            complianceModule.canTransfer(order.rwaToken, msg.sender, order.creator),
            "Transfer not compliant"
        );

        uint256 totalCost = (amount * order.pricePerToken) / 1e18;
        uint256 fee = (totalCost * platformFeeBps) / 10000;
        uint256 sellerProceeds = totalCost - fee;

        // Seller sends RWA tokens
        IERC20(order.rwaToken).safeTransferFrom(msg.sender, order.creator, amount);

        // Pay seller from escrowed funds
        IERC20(order.paymentToken).safeTransfer(msg.sender, sellerProceeds);
        if (fee > 0) {
            IERC20(order.paymentToken).safeTransfer(feeCollector, fee);
            totalFeesCollected[order.paymentToken] += fee;
        }

        order.filledAmount += amount;
        order.status = (order.filledAmount == order.tokenAmount)
            ? OrderStatus.FILLED
            : OrderStatus.PARTIALLY_FILLED;

        emit OrderFilled(orderId, msg.sender, amount, totalCost);
    }

    /**
     * @notice Cancel an active order and refund escrowed assets
     */
    function cancelOrder(uint256 orderId) external nonReentrant {
        Order storage order = orders[orderId];
        require(order.creator == msg.sender || hasRole(OPERATOR_ROLE, msg.sender), "Not authorized");
        require(order.status == OrderStatus.ACTIVE || order.status == OrderStatus.PARTIALLY_FILLED, "Cannot cancel");

        uint256 remaining = order.tokenAmount - order.filledAmount;
        order.status = OrderStatus.CANCELLED;

        if (order.orderType == OrderType.SELL) {
            // Refund unsold RWA tokens
            IERC20(order.rwaToken).safeTransfer(order.creator, remaining);
        } else {
            // Refund unspent payment tokens
            uint256 refund = (remaining * order.pricePerToken) / 1e18;
            IERC20(order.paymentToken).safeTransfer(order.creator, refund);
        }

        emit OrderCancelled(orderId);
    }

    // --- Admin functions ---

    function listToken(address token, bool listed) external onlyRole(OPERATOR_ROLE) {
        listedTokens[token] = listed;
        emit TokenListed(token, listed);
    }

    function setAcceptedPaymentToken(address token, bool accepted) external onlyRole(OPERATOR_ROLE) {
        acceptedPaymentTokens[token] = accepted;
    }

    function setPlatformFee(uint256 newFeeBps) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newFeeBps <= MAX_FEE_BPS, "Fee too high");
        platformFeeBps = newFeeBps;
        emit FeeUpdated(newFeeBps);
    }

    function setFeeCollector(address newCollector) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newCollector != address(0), "Invalid address");
        feeCollector = newCollector;
    }

    // --- View functions ---

    function getOrderCount() external view returns (uint256) {
        return orders.length;
    }

    function getUserOrders(address user) external view returns (uint256[] memory) {
        return userOrders[user];
    }

    function getActiveOrdersForToken(address rwaToken) external view returns (uint256[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < orders.length; i++) {
            if (orders[i].rwaToken == rwaToken &&
                (orders[i].status == OrderStatus.ACTIVE || orders[i].status == OrderStatus.PARTIALLY_FILLED)) {
                count++;
            }
        }

        uint256[] memory result = new uint256[](count);
        uint256 idx = 0;
        for (uint256 i = 0; i < orders.length; i++) {
            if (orders[i].rwaToken == rwaToken &&
                (orders[i].status == OrderStatus.ACTIVE || orders[i].status == OrderStatus.PARTIALLY_FILLED)) {
                result[idx++] = i;
            }
        }
        return result;
    }
}
