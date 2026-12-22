/*
Steps
1. Write the import statement, and create the express.app
2. Use the router imported in ('/')
3. Declare the port as a variable -> 3000 or 3001
4. Start the app -> .listen (?)
*/ 

// Step 1
const express = require("express"); // import express package
const route = require("./routes/route"); // import route from route.js
const app = express(); // create the express app

// Step 2
app.use("/", route);

// Step 3 and Step 4
const port = 3000;
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});