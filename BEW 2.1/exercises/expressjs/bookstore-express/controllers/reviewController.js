const { reviews } = require('../data/store');

const getAllReviews = (req, res) => {
  res.json(reviews);
};

const getReviewById = (req, res) => {
  const review = reviews.find((r) => r.id === req.params.id);
  if (!review) {
    return res.status(404).json({ error: 'Review not found' });
  }
  res.json(review);
};

module.exports = { getAllReviews, getReviewById };