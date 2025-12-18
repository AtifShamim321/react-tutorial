import React, { useState } from "react";
import College from "./College";
import { SubjectContext } from "./ContextData";

const App = () => {
  const [subject, setSubject] = useState("English");
  return (
    <div style={{ backgroundColor: "yellow", padding: "10px" }}>
      <SubjectContext.Provider value={subject}>
        <label htmlFor="subject">Select Subject : </label>
        <select name="" id="subject"onChange={(e)=>setSubject(e.target.value)}>
          <option value="Maths">Maths</option>
          <option value="History">History</option>
          <option value="Physics">Physics</option>
          <option value="Economics">Economics</option>
          <option value="Hindi">Hindi</option>
        </select>
        <h2>Context API</h2>
        <College />
      </SubjectContext.Provider>
    </div>
  );
};

export default App;
