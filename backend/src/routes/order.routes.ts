import { Router } from "express";
import orderController from "../controllers/order.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

/**
 * @openapi
 * /api/orders:
 *   post:
 *     tags: [Orders]
 *     operationId: placeOrder
 *     summary: Place an order
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Order placed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/OrderResponse"
 *       400:
 *         description: Cart is empty or stock is insufficient
 *       401:
 *         description: Authentication required
 *
 *   get:
 *     tags: [Orders]
 *     operationId: getOrderHistory
 *     summary: Get order history
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Order history fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/OrderListResponse"
 *       401:
 *         description: Authentication required
 */
router.post("/", protect, orderController.placeOrder);
router.get("/", protect, orderController.getOrderHistory);

export default router;
