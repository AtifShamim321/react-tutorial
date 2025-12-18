import React, { useRef, useState } from "react";

const App = () => {
  const myRef = useRef(null)

  const toggleDisplay = () => {
    if (myRef.current.style.display != "none") {
      myRef.current.style.display = "none";
    } else {
      myRef.current.style.display = "inline";
    }
  };

  const handleRef = () => {
    myRef.current.focus();
    myRef.current.style.color = "yellow";
    myRef.current.style.backgroundColor = "black";
    myRef.current.style.width = "150px";
    myRef.current.style.height = "35px";
    myRef.current.style.borderRadius = "20px";
  };

  return (
    <div>
      <h2>useRef in React.Js</h2>
      <button onClick={toggleDisplay}>Toggle</button>
      <input type="text" placeholder="Enter Name : " ref={myRef} />
      &nbsp; &nbsp; &nbsp; &nbsp;
      <button
        style={{ height: "30px", width: "90px", borderRadius: "30px" }}
        onClick={handleRef}
      >
        Click
      </button>
      <br />
      <br />
      <br />
    </div>
  );
};

export default App;
