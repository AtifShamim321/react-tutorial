import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState("atif");
  const [password, setPassword] = useState("23433");
  const [email, setEmail] = useState("atif12@gmail.com");
  const handleForm = (e) => {
    setName('');
    setPassword('');
    setEmail('');
  };
  return (
    <div>
      <h2>Contrroller Component</h2>
      <form action="" method="get">
        <input
          type="text"
          placeholder="Enter Value"
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />
        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />
        <button onClick={handleForm}>LogIn</button>
        <h3>{name}</h3>
        <h3>{password}</h3>
        <h3>{email}</h3>
      </form>
    </div>
  );
};

export default App;
