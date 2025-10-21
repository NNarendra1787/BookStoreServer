import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please enter book title"],
        },
        author: {
            type : String,
            required: [true, "Please enter auther name"],
        },
        price: {
            type: Number,
            required: [true, "Please enter book price"],
        },
        genre: {
            type: String,
            required: [true, "Please specify genre"],
        },
        stock: {
            type: Number,
            default: 0,
        },
        ISBN: {
            type: String,
            unique: true,
        },
        description: {
            type: String,
        },
        imageUrl: {
            type: String,
            default: "https://via.placeholder.com/150",
        }
        
    },

    {timestamps: true}
)

const Book = mongoose.model("Book", bookSchema);
export default Book;