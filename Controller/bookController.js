import Book from "../Models/bookModel.js";

// @desc   Get all books (with search + pagination)
// @route  GET /api/books
// @access Public
// export const getBooks = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = 10;
//     const search = req.query.search || "";

//     const query = {
//       title: { $regex: search, $options: "i" },
//     };

//     const count = await Book.countDocuments(query);
//     const books = await Book.find(query)
//       .limit(limit)
//       .skip((page - 1) * limit)
//       .sort({ createdAt: -1 });

//     res.json({
//       books,
//       currentPage: page,
//       totalPages: Math.ceil(count / limit),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// Checking rate

// export const getBooks = async (req, res) => {
//   console.log("📘 GET /api/books hit");
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = 100;
//     const search = req.query.search || "";

//     const query = { title: { $regex: search, $options: "i" } };

//     console.log("🔍 Running Mongo query:", query);

//     const count = await Book.countDocuments(query);
//     console.log("📊 Total count:", count);

//     const books = await Book.find(query)
//       .limit(limit)
//       .skip((page - 1) * limit)
//       .sort({ createdAt: -1 });

//     console.log("✅ Books fetched:", books.length);

//     res.json({
//       books,
//       currentPage: page,
//       totalPages: Math.ceil(count / limit),
//     });
//   } catch (error) {
//     console.error("❌ getBooks failed:", error);
//     res.status(500).json({ message: error.message });
//   }
// };

export const getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page 1
    const limit = parseInt(req.query.limit) || 12; // default 12 books per page
    const skip = (page - 1) * limit;

    const totalBooks = await Book.countDocuments();
    const books = await Book.find().skip(skip).limit(limit);

    res.status(200).json({
      page,
      totalPages: Math.ceil(totalBooks / limit),
      totalBooks,
      books,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// @desc   Get single book
// @route  GET /api/books/:id
// @access Public
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Add a new book
// @route  POST /api/books
// @access Admin
export const addBook = async (req, res) => {
  try {
    const { title, author, price, genre, stock, ISBN, description, imageUrl } =
      req.body;

    const bookExists = await Book.findOne({ ISBN });
    if (bookExists) {
      return res.status(400).json({ message: "Book with this ISBN already exists" });
    }

    const book = await Book.create({
      title,
      author,
      price,
      genre,
      stock,
      ISBN,
      description,
      imageUrl,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addBooks = async (req, res) => {
  try {
    const books = req.body; // expecting an array of book objects

    if (!Array.isArray(books)) {
      return res.status(400).json({ message: "Please send an array of books" });
    }

    // Insert multiple books; skip duplicates based on unique indexes
    const insertedBooks = await Book.insertMany(books, { ordered: false });

    res.status(201).json({
      message: "Books added successfully",
      count: insertedBooks.length,
      books: insertedBooks
    });
  } catch (error) {
    // Handle duplicate key errors silently
    if (error.code === 11000) {
      return res.status(201).json({
        message: "Some books already existed and were skipped",
        books: error.insertedDocs || []
      });
    }
    res.status(500).json({ message: error.message });
  }
};


// @desc   Update a book
// @route  PUT /api/books/:id
// @access Admin
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      Object.assign(book, req.body);
      const updatedBook = await book.save();
      res.json(updatedBook);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete a book
// @route  DELETE /api/books/:id
// @access Admin
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      await book.deleteOne();
      res.json({ message: "Book removed successfully" });
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// export const getBooks = async (req, res) => {
//   console.log("📘 GET /api/books hit");
//   try {
//     const books = await Book.find();
//     res.json(books);
//   } catch (error) {
//     console.error("❌ Error fetching books:", error);
//     res.status(500).json({ message: error.message });
//   }
// };

// export const getBooks = async (req, res)=>{
//   res.json({message: "API working"});
// }

// export const addBook = async (req, res) => {
//   console.log("📗 POST /api/books hit");
//   try {
//     const book = new Book(req.body);
//     await book.save();
//     res.status(201).json({ message: "Book added successfully", book });
//   } catch (error) {
//     console.error("❌ Error adding book:", error);
//     res.status(500).json({ message: error.message });
//   }
// };
