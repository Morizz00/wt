const express = require("express");
const app = express();

app.set("view engine", "ejs");

const students = [
 { rollno: 101, name: "Ali", branch: "CSE", marks: 85 },
 { rollno: 102, name: "Sara", branch: "CSE", marks: 72 },
 { rollno: 103, name: "John", branch: "IT", marks: 35 },
 { rollno: 104, name: "Fatima", branch: "ECE", marks: 91 }
];

function showMemo(req, res) {
 res.render("memo", { title: "Student Marks Memo", students: students });
}

app.get("/", showMemo);

app.listen(8080, function () {
 console.log("Server running at http://localhost:8080");
});
