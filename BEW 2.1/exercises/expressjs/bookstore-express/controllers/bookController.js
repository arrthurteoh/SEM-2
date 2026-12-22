const { books } = require('../data/store');

const getAllBooks = (req, res) => {
  res.json(books);
};

const getBookById = (req, res) => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.json(book);
};

module.exports = { getAllBooks, getBookById };