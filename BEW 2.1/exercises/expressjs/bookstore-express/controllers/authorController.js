const { authors } = require('../data/store');

const getAllAuthors = (req, res) => {
  res.json(authors);
};

const getAuthorById = (req, res) => {
  const author = authors.find((a) => a.id === req.params.id);
  if (!author) {
    return res.status(404).json({ error: 'Author not found' });
  }
  res.json(author);
};

module.exports = { getAllAuthors, getAuthorById };