const express = require("express");
const app = express();

const loginRoute = require("./Routes/login");
const signupRoute = require("./Routes/signup");

app.get("/", function (req, res) {
 res.send("<h1>Home Page</h1>" +

       "<a href='/Login'>Login</a> | <a href='/Signup'>Signup</a>");
});

app.use("/Login", loginRoute);
app.use("/Signup", signupRoute);

app.get("/display/:name/:pwd", function (req, res) {
 var username = req.params.name;
 var password = req.params.pwd;
 res.send("<h2>Welcome, " + username + "!</h2>" +

       "<p>Password received has " + password.length + " characters.</p>");
});

app.listen(8080, function () {
 console.log("Server running at http://localhost:8080");
});
