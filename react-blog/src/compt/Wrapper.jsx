import React from "react";

const Wrapper = ({ color,backgroundColor, children }) => {
  return <div style={{color,backgroundColor}}>{children}</div>;
};

export default Wrapper;
