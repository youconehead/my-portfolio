import './App.css';
import noob from "./assets/noob.jpg";
function App() {

  const yourName = "Artin";

  const currentYear = 2026;

  const color = "orange";

  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>Three things im excited for:</p>
      <ul>
        <li>Figuring out the structure</li>
        <li>Learning how to use React in websites</li>
        <li>Getting it working for real websites</li>
      </ul>

      <p>I’m learning React in {currentYear}.</p>
      <p style={{ color: color }}>This is my favorite color</p>
      <p>This is my first React component!</p>
    <img src={noob} alt="Noob" />
    </div>

  );

}


export default App;
