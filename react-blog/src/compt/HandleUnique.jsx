import React, { useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState("");

  const handleAddUsers = () => {
    setUsers([...users, user]);
  };

  const total=users.length;
  const last=users[users.length-1]
  const unique=[...new Set(users)].length;

  return (
    <div>
      <h2>Total User : {total}</h2>
      <h2>Last User : {last}</h2>
      <h2>Unique User : {unique}</h2>
      <input
        type="text"
        onChange={(e) => setUser(e.target.value)}
        placeholder="Add New User"
      />
      <button onClick={handleAddUsers}>Add User</button>

      {users.map((item, index) => {
        return <h4 key={index}>{item}</h4>;
      })}
    </div>
  );
};

export default App;
