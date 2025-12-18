import React, { useEffect, useState } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(0);

  function onceCalled() {
    console.log("callonce function called");
  }

  function twiceCalled() {
    console.log(" twice function called twice");
  }

  useEffect(() => {
    onceCalled();
  }, [counter]);

  
  useEffect(() => {
    twiceCalled();
  }, [data]);

  return (
    <div>
      <h2>useEffect Hook</h2>
      <button onClick={() => setCounter(counter + 1)}>
        Counter : {counter}
      </button>
      &nbsp;&nbsp;
      <button onClick={() => setData(data + 1)}>Data : {data}</button>
    </div>
  );
};

export default App;
