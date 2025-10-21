import express from "express"
import dotenv from  "dotenv"
import cors from "cors"
import connectDB from "./Config/db.js";
import userRoutes from "./Routers/userRoutes.js";
import bookRoutes from "./Routers/bookRoutes.js";
import orderRoutes from "./Routers/orderRoutes.js";
import { errorHandler } from "./Middleware/errorMiddleware.js";
import adminRoutes from "./Routers/adminRoutes.js";


dotenv.config();
connectDB();

const app = express();
app.use(cors({
    origin: "*"
}));
app.use(express.json());


// Routes

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);


// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})