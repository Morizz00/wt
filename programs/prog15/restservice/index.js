const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const app = express();
app.use(cors());
app.use(express.json());
const client = new MongoClient("mongodb://127.0.0.1:27017");
const students = client.db("college").collection("students");

app.get("/retrieve", async (req, res) => {
 res.json(await students.find({}).toArray());
});
app.post("/insert", async (req, res) => {
 await students.insertOne(req.body);
 res.json({message: "Student inserted"});
});
app.put("/update", async (req, res) => {
 await students.updateOne({rollno: req.body.rollno},
  {$set: {name: req.body.name, branch: req.body.branch}});
 res.json({message: "Student updated"});
});
app.delete("/delete/:rollno", async (req, res) => {
 await students.deleteOne({rollno: Number(req.params.rollno)});
 res.json({message: "Student deleted"});
});
client.connect().then(() => app.listen(8080));
