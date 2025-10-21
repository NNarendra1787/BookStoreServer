import express from "express"
import { addBook, addBooks, deleteBook, getBookById, getBooks, updateBook } from "../Controller/bookController.js"
import { adminOnly, protect } from "../Middleware/authMiddleware.js";

const bookRoutes = express.Router();

bookRoutes.get("/", getBooks);
bookRoutes.get("/:id", getBookById);

// Admin-only routes
bookRoutes.post("/", protect, adminOnly, addBook);
bookRoutes.post("/s", protect, adminOnly, addBooks);
bookRoutes.put("/:id", protect, adminOnly, updateBook);
bookRoutes.delete("/:id", protect, adminOnly, deleteBook);


export default bookRoutes;