import { useState, useEffect } from "react";

function App() {
 const [students, setStudents] = useState([]);
 const [imarks, setImarks] = useState([]);
 const [emarks, setEmarks] = useState([]);

useEffect(() => {
 fetch("http://localhost:8080/students")
  .then((res) => res.json())
  .then((data) => setStudents(data));

 fetch("http://localhost:8080/imarks")
  .then((res) => res.json())
  .then((data) => setImarks(data));

 fetch("http://localhost:8080/emarks")
  .then((res) => res.json())
  .then((data) => setEmarks(data));
}, []);

return (
 <div style={{ margin: "20px" }}>
  <h2>Student Marks (SPA using REST Service)</h2>

  <table border="1" cellPadding="8" cellSpacing="0">
    <thead>
     <tr>

      <th>Roll No</th>
      <th>Name</th>
      <th>Internal</th>
      <th>External</th>
      <th>Total</th>
     </tr>
    </thead>
    <tbody>
     {students.map((s) => {
      const i = imarks.find((m) => m.rollno === s.rollno);
      const e = emarks.find((m) => m.rollno === s.rollno);
      const internal = i ? i.internal : 0;
      const external = e ? e.external : 0;

      return (
        <tr key={s.rollno}>
         <td>{s.rollno}</td>
         <td>{s.name}</td>
         <td>{internal}</td>
         <td>{external}</td>
         <td>{internal + external}</td>
        </tr>
      );
     })}
    </tbody>
  </table>
 </div>

 );
}

export default App;
