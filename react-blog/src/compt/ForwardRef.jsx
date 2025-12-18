import React, { useRef } from "react";
import UserInput from "./UserInput";

const App = () => {
  const inputRef = useRef(null);

  const updateInput = () => {
    inputRef.current.focus();
    inputRef.current.value = 4000;
    inputRef.current.style.color='blue'
  };
  return (
    <div>
      <h2>Forward Ref</h2>
      <UserInput  ref={inputRef}/>
      <button onClick={updateInput}>Update Input Field</button>
    </div>
  );
};

export default App;
