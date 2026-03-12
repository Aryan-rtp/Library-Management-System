const express = require("express")
const Book = require("../model/lib.model")
const routes = express.Router()

routes.post("/books", async (req, res) => {
  try {
    const book = new Book(req.body)
    const savedBook = await Book.create(book)
    res.status(201).json(savedBook)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})
routes.get("/books", async (req, res) => {
  try {
    const books = await Book.find()
    res.json(books)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
routes.get("/books/search", async (req, res) => {
  try {
    const title = req.query.title

    const books = await Book.find({
      title: { $regex: title, $options: "i" }
    })

    res.json(books)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
routes.get("/books/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)

    if (!book) {
      return res.status(404).json({ message: "Book not found" })
    }

    res.json(book)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
routes.put("/books/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" })
    }

    res.json(updatedBook)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})



routes.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id)

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" })
    }

    res.json({ message: "Book deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
module.exports = routes