import User from "../Models/userModel.js";
import Book from "../Models/bookModel.js";
import Order from "../Models/orderModel.js";


export const getAdminStats = async (req, res)=>{
    try {
        const totalUsers = await User.countDocuments();
        const totalBooks = await Book.countDocuments();
        const totalOrders = await Order.countDocuments();

        // Calculate total revenue from all orders
        const revenueData = await Order.aggregate([
            {$group: {_id: null, totalRevenue: {$sum: "$totalPrice"}}},
        ])

        const totalRevenue = revenueData[0]?.totalRevenue || 0;

        const statusBreakdown = await Order.aggregate([
            {$group: {_id: "$status", count: {$sum: 1}}},
        ])

        res.json({
            totalUsers,
            totalBooks,
            totalOrders,
            totalRevenue,
            statusBreakdown,
        })

    } catch (error) {
        res.status(500).json({message: error.message});
    }
}