const { MongoClient } = require("mongodb");
const client = new MongoClient("mongodb://127.0.0.1:27017");

async function main() {
 await client.connect();
 console.log("Connected to MongoDB");
 const db = client.db("college");
 try {
  await db.createCollection("students");
  await db.createCollection("courses");
  console.log("Collections created");
  await db.collection("students").insertMany([

    {rollno: 101, name: "Ali", branch: "CSE"},
    {rollno: 102, name: "Sara", branch: "IT"},
    {rollno: 103, name: "John", branch: "ECE"}
  ]);
  await db.collection("courses").insertOne({
    code: "WT", title: "Web Technologies"
  });
  console.log("Documents inserted");
  const list = await db.listCollections().toArray();
  console.log("Collections in college database:");
  for (const c of list) console.log(" - " + c.name);
 } finally {
  await client.close();
 }
}
main().catch(console.log);
