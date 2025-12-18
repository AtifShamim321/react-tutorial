import React, { useContext, useState } from "react";
import { SubjectContext } from "./ContextData";

const Subject = () => {
  const subject = useContext(SubjectContext);
  return (
    <div style={{ backgroundColor: "red", padding: "10px" }}>
      <h2>Subject is : {subject}</h2>
    </div>
  );
};

export default Subject;
