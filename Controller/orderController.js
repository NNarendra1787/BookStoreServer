import Order from "../Models/orderModel.js";
import Book from "../Models/bookModel.js";
import User from "../Models/userModel.js";

export const createOrder = async (req, res)=>{
    try {
        const {items, totalPrice } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({message: "No order items provided"});
        }

        for(const item of items){
            const book = await Book.findById(item.book);
            if (book) {
                book.stock -= item.quantity;
                await book.save();
            }
        }

        const order = await Order.create({
            user: req.user._id,
            items,
            totalPrice,
        })

        res.status(201).json(order);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const getMyOrders = async (req, res)=>{
    try {
        const orders = await Order.find({user: req.user._id}).populate("items.book", "title price");
        res.json(orders);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}



export const getAllOrders = async (req, res)=>{
    try{
        const orders = await Order.find().populate("user", "name email").populate("items.book");
        res.json(orders);
    }
    catch(err){
        res.status(500).json({message: err.message});
    }
}

export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = req.body.status || order.status;
    order.paymentStatus = req.body.paymentStatus || order.paymentStatus;

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};