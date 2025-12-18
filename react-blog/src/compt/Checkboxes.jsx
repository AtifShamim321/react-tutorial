import React from "react";

const App = () => {
  return (
    <div>
      <h2>Handle Checkbox</h2>
      <label htmlFor="php">PHP</label>
      <input type="radio" name="language" id="php" />
      &nbsp; &nbsp;
      <label htmlFor="java">Java</label>
      <input type="radio" name="language" id="java" />
      &nbsp; &nbsp;
      <label htmlFor="python">Python</label>
      <input type="radio" name="language" id="python" />
      &nbsp; &nbsp;
      <label htmlFor="javascript">Javascript</label>
      <input type="radio" name="language" id="javascript" />
      &nbsp; &nbsp;
      <label htmlFor="kotlin">Kotlin</label>
      <input type="radio" name="language" id="kotlin" />
      &nbsp; &nbsp;
      <label htmlFor="swift">Swift</label>
      <input type="radio" name="language" id="swift" />
    </div>
  );
};

export default App;
