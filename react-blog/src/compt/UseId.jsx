import React, { useId } from "react";

const App = () => {
  return (
    <div>
      <UserForm />
      <hr />
      <UserForm />
    </div>
  );
};

const UserForm = () => {
  const user = useId();

  return (
    <div>
      <form action="">
        <label htmlFor={user + "name"}>Enter User Name : </label>
        <input type="text" id={name} placeholder="Enter Name" />
        <br />
        <br />
        <label htmlFor={user + "password"}>Enter Password : </label>
        <input type="password" id={password} placeholder="Enter Password" />
        <br />
        <br />
        <label htmlFor={user + "skills"}>Enter Skills : </label>
        <input type="text" id={skills} placeholder="Enter Skills" />
        <br />
        <br />
        <input type="checkbox" id={user + "terms"} />
        <label htmlFor={terms}>Enter Terms and Conditions</label>
      </form>
    </div>
  );
};

export default App;
