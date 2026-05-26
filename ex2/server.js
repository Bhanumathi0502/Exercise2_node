const express = require('express');
const mongoose = require('mongoose');
const Author = require('./models/Author');
const Book = require('./models/Book');
const app = express();
app.use(express.json());
// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/relationships_demo')
 .then(() => console.log('MongoDB connected'))
 .catch(err => console.error('MongoDB connection error:', err));
// --- Create routes ---
// Create a new author
app.post('/authors', async (req, res) => {
 try {
 const newAuthor = new Author(req.body);
 await newAuthor.save();
 res.status(201).send(newAuthor);
 } catch (err) {
 res.status(400).send(err);
 }
});
// Create a new book and associate it with an author
app.post('/books', async (req, res) => {
 try {
 const { title, authorId } = req.body;
 const newBook = new Book({ title, author: authorId });
 await newBook.save();
 res.status(201).send(newBook);
 } catch (err) {
 res.status(400).send(err);
 }
});
// Get all books and populate the author's information
app.get('/books', async (req, res) => {
 try {
 const books = await Book.find().populate('author');
 res.send(books);
 } catch (err) {
 res.status(500).send(err);
 }
});
// Get a specific author and populate their books using the virtual field
app.get('/authors/:id', async (req, res) => {
 try {
 const author = await Author.findById(req.params.id).populate('books');
 if (!author) return res.status(404).send();
 res.send(author);
} catch (err) {
 res.status(500).send(err);
 }
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
 console.log(`Server is running on port ${port}`);
});
