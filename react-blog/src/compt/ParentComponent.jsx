import React from "react";
import User from "./User";

const App = () => {
  const displayName = (name) => {
    alert(name);
  };

  const getUser = () => {
    alert("get user function called");
  };
  return (
    <div>
      <h2>Call Parent Components Function from Child Component</h2>
      <User displayName={displayName} name="Atif Shamim" onClick={getUser}/>
      <User displayName={displayName} name="Arbaz Tomer" onClick={getUser}/>
      <User displayName={displayName} name="Asif Shamim" onClick={getUser}/>
      <User displayName={displayName} name="Mohammad Talib"onClick={getUser} />
      <User displayName={displayName} name="Rajeev Kumar"onClick={getUser} />
    </div>
  );
};

export default App;
