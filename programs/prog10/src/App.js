function App() {
 // JavaScript variables that we will show inside JSX
 const name = "Student";
 const a = 10;
 const b = 20;
 const today = new Date().toDateString();

 return (
  <div>
    {/* Normal HTML elements written inside JSX */}
    <h1>Hello, {name}!</h1>
    <p>This page is rendered using React JSX.</p>

    {/* JavaScript expressions are written inside { } */}
    <p>
     {a} + {b} = {a + b}
    </p>
    <p>Today's date is {today}</p>

    {/* Inline style is written as an object: style={{ ... }} */}
    <p style={{ color: "blue", fontSize: "20px" }}>
     This text is styled using JSX.
    </p>

    {/* Use className instead of class */}
    <h3 className="heading">JSX is HTML + JavaScript</h3>
  </div>
 );
}

export default App;
