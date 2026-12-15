const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const app = express();
app.use(cors());
const client = new MongoClient("mongodb://127.0.0.1:27017");

async function start() {
 await client.connect();
 const students = client.db("college").collection("students");
 app.get("/retrieve", async (req, res) => {
  res.json(await students.find({}).toArray());
 });
 app.listen(8080);
}
start().catch(console.log);
