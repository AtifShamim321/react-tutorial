import React, { useState } from "react";
import AddUser from "./compt/AddUser";
import DisplayUser from "./compt/DisplayUser";

const App = () => {
    const [user, setUser] = useState('');
  return (
    <div>
      <AddUser  setUser={setUser}/>
      <DisplayUser user={user}/>
    </div>
  );
};

export default App;
