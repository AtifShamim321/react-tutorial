import { useEffect, useState } from "react";
import Clock from "./Clock";

const App = () => {
  const [color, setColor] = useState("");

  const handleColor = (e) => {
    setColor(e.target.value);
  };

  return (
    <div>
      <h2>Digital Clock in React.Js</h2>
      <label htmlFor="change">Select Color : </label>
      <select name="change" id="change" onChange={handleColor}>
        <option value={"red"}>Red</option>
        <option value={"blue"}>Blue</option>
        <option value={"green"}>Green</option>
        <option value={"orange"}>Orange</option>
        <option value={"white"}>White</option>
      </select>
      <Clock color={color} />
    </div>
  );
};

export default App;
