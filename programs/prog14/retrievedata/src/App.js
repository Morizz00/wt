import { useState, useEffect } from "react";

function App() {
 const [students, setStudents] = useState([]);

 useEffect(() => {
  fetch("http://localhost:8080/retrieve")
    .then((res) => res.json())
    .then((data) => setStudents(data));
 }, []);

 return (
  <div style={{ margin: "20px" }}>
    <h2>Students Data from MongoDB</h2>

    <table border="1" cellPadding="8" cellSpacing="0">
     <thead>
      <tr>

        <th>Roll No</th>
        <th>Name</th>
        <th>Branch</th>
      </tr>
     </thead>
     <tbody>
      {students.map((s) => (
        <tr key={s._id}>
         <td>{s.rollno}</td>

         <td>{s.name}</td>
         <td>{s.branch}</td>
        </tr>
      ))}
     </tbody>
    </table>
  </div>
 );
}

export default App;
