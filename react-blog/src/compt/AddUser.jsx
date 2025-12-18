import React, { useState } from "react";

const AddUser = ({setUser}) => {

  return (
    <div>
      <h2>Add User : {setUser}</h2>
      <input
        type="text"
        onChange={(e) => setUser(e.target.value)}
        placeholder="Enter user Name : "
      />
      <hr />
    </div>
  );
};

export default AddUser;
