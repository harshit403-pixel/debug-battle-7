import { Router } from "express";
import cartController from "../controllers/cart.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

/**
 * @openapi
 * /api/cart:
 *   get:
 *     tags: [Cart]
 *     operationId: getCart
 *     summary: Get current user's cart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/CartResponse"
 *       401:
 *         description: Authentication required
 *
 *   post:
 *     tags: [Cart]
 *     operationId: addItemToCart
 *     summary: Add an item to the cart
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/AddCartItemRequest"
 *     responses:
 *       200:
 *         description: Item added to cart successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/CartResponse"
 *       400:
 *         description: Invalid quantity or insufficient stock
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Product not found
 */
router.get("/", protect, cartController.getCart);
router.post("/", protect, cartController.addItemToCart);

export default router;
