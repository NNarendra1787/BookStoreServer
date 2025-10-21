import express from "express"
import { createOrder, getAllOrders, getMyOrders, updateOrderStatus } from "../Controller/orderController.js"
import { adminOnly, protect } from "../Middleware/authMiddleware.js"

const orderRoutes = express.Router();

orderRoutes.post("/", protect, createOrder)
orderRoutes.get("/my-orders", protect, getMyOrders)
orderRoutes.get("/", protect, adminOnly, getAllOrders)
orderRoutes.put("/:id/status", protect, adminOnly ,updateOrderStatus)

export default orderRoutes;