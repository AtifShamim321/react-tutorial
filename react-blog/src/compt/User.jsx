import React from "react";

const User = ({  name='peter parker' }) => {
  return (
    <div>
      <h2>Hi, {name}</h2>
    </div>
  );
};

export default User;
