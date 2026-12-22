const express = require('express');
const router = express.Router();
const { getAllAuthors, getAuthorById } = require('../controllers/authorController');

router.get('/', getAllAuthors);
router.get('/:id', getAuthorById);

module.exports = router;