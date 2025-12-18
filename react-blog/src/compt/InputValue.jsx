import React, { useState } from "react";

const App = () => {
  const [value, setValue] = useState("");
  return (
    <div>
      <h2>Get Input Field Value </h2>
      <input
        type="text"
        placeholder="Enter User Name :"
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={() => setValue("")}>Clear Value</button>

      <h3>{value}</h3>
    </div>
  );
};

export default App;
