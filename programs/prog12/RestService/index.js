const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

app.get("/students", (req, res) => {
 res.json(require("./students.json"));
});
app.get("/imarks", (req, res) => {
 res.json(require("./imarks.json"));
});
app.get("/emarks", (req, res) => {
 res.json(require("./emarks.json"));
});
app.listen(8080);
