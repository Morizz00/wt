const express = require("express");
const router = express.Router();

router.get("/", function (req, res) {
 res.send("<h2>Login Page</h2><p>Please enter your username and password.</p>");
});

module.exports = router;
