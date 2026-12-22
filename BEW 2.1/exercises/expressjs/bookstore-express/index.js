const express = require('express');
const app = express();

const bookRoutes = require('./routes/bookRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const authorRoutes = require('./routes/authorRoutes');

app.use('/books', bookRoutes);
app.use('/reviews', reviewRoutes);
app.use('/authors', authorRoutes);

const port = 3000;
app.listen(port, () => {
    console.log(`Bookstore-Express is running at http://localhost:${port}`);
});