import { useState } from "react";

function Greeting(props) {
 return <h2>Welcome, {props.user}!</h2>;
}

function App() {
 const [count, setCount] = useState(0);
 const [name, setName] = useState("");
 const [branch, setBranch] = useState("CSE");
 const [message, setMessage] = useState("");
 const students = ["Ali - CSE", "Sara - IT", "John - ECE"];

 function submit(e) {
  e.preventDefault();
  setMessage("Registered " + name + " in " + branch);
 }

 return (
  <div style={{margin: "20px"}}>
    <Greeting user="React Learner" />
    <h3>Event Example</h3>
    <p>Button clicked {count} times</p>
    <button onClick={() => setCount(count + 1)}>Click Me</button>
    <button onClick={() => setCount(0)}>Reset</button>
    <h3>List Example</h3>
    <ul>{students.map(s => <li key={s}>{s}</li>)}</ul>
    <h3>Form Example</h3>
    <form onSubmit={submit}>

     Name: <input value={name}
      onChange={e => setName(e.target.value)} />
     <br /><br />
     Branch: <select value={branch}
      onChange={e => setBranch(e.target.value)}>
      <option>CSE</option><option>IT</option><option>ECE</option>
     </select><br /><br />
     <button>Submit</button>
    </form>
    <p>{message}</p>
  </div>
 );
}
export default App;
