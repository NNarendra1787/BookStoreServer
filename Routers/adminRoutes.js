import express from "express";
import { getAdminStats } from "../Controller/adminController.js";
import { protect, adminOnly } from "../Middleware/authMiddleware.js";

const adminRoutes = express.Router();

//Get / api/admin/stats -> admin dashbord data
adminRoutes.get("/stats", protect, adminOnly, getAdminStats);

export default adminRoutes;