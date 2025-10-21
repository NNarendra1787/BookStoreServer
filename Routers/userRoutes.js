import express from "express"
import { LoginUser, RegisterUser, makeAdmin, makeNewAdmin, updateUserProfile } from "../Controller/userController.js"
import { adminOnly, protect } from "../Middleware/authMiddleware.js";

const userRoutes  = express.Router();

userRoutes.post("/register", RegisterUser);
userRoutes.post("/login", LoginUser);
userRoutes.post("/make-admin", makeNewAdmin);
userRoutes.put("/:id/make-admin", protect, adminOnly, makeAdmin);

userRoutes.put("/update-profile", protect, updateUserProfile);

export default userRoutes