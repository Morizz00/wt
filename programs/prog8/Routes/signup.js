const express = require("express");
const router = express.Router();

router.get("/", function (req, res) {
 res.send("<h2>Signup Page</h2><p>Create a new account here.</p>");
});

module.exports = router;
