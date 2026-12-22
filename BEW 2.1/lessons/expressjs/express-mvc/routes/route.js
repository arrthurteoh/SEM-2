const express = require("express") // Import the express package
const router  = express.Router() // Create an express router variable
const controller = require('../controllers/controller') // Import the controller from the controller file.

router.get('/', controller.homePage)
router.get('/about', controller.aboutPage)

module.exports = router