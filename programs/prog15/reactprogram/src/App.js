import { useState, useEffect } from "react";
const API = "http://localhost:8080";

function App() {
 const [students, setStudents] = useState([]);
 const [rollno, setRollno] = useState("");
 const [name, setName] = useState("");
 const [branch, setBranch] = useState("");
 const [message, setMessage] = useState("");

 async function loadData() {
  const res = await fetch(API + "/retrieve");
  setStudents(await res.json());
 }
 useEffect(() => { loadData(); }, []);

 function clearForm() {

 setRollno(""); setName(""); setBranch("");
}
async function save(path, method) {
 if (!rollno || !name || !branch) return;
 const res = await fetch(API + path, {

  method: method,
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({rollno: Number(rollno), name, branch})
 });
 const data = await res.json();
 setMessage(data.message);
 clearForm();
 loadData();
}
async function remove(roll) {
 const res = await fetch(API + "/delete/" + roll,
  {method: "DELETE"});
 const data = await res.json();
 setMessage(data.message);
 loadData();
}
function edit(s) {
 setRollno(s.rollno); setName(s.name); setBranch(s.branch);
}

return (
 <div style={{margin: "20px"}}>
  <h2>Student Records (Insert, Update, Delete)</h2>
  Roll No: <input value={rollno}

    onChange={e => setRollno(e.target.value)} /><br /><br />
  Name: <input value={name}
    onChange={e => setName(e.target.value)} /><br /><br />
  Branch: <input value={branch}
    onChange={e => setBranch(e.target.value)} /><br /><br />
  <button onClick={() => save("/insert", "POST")}>Insert</button>
  <button onClick={() => save("/update", "PUT")}>Update</button>
  <button onClick={clearForm}>Clear</button>
  <p>{message}</p>
  <table border="1" cellPadding="8" cellSpacing="0">
    <thead><tr><th>Roll No</th><th>Name</th>

     <th>Branch</th><th>Actions</th></tr></thead>
    <tbody>{students.map(s => (
     <tr key={s._id}>

      <td>{s.rollno}</td><td>{s.name}</td><td>{s.branch}</td>
      <td><button onClick={() => edit(s)}>Edit</button>
        <button onClick={() => remove(s.rollno)}>Delete</button></td>
     </tr>
    ))}</tbody>
  </table>

  </div>
 );
}
export default App;
