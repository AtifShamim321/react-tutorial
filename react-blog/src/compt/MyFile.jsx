import React from "react";
import styled from "./MyFile.module.css";
const MyFile = () => {
  const setColor = {
    color: "blue",
    border: "2px solid black",
    wordSpacing: "10px",
    fontSize:'25px'
  };
  return (
    <div>
      <h1 className={styled.headOne}>This is my File</h1>

      <div style={setColor}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officiis,
        quasi enim ducimus, maxime at velit quam qui vitae beatae in rerum, eum
        laborum nobis. Ratione dignissimos sint consequatur accusantium magnam
        maxime, quas qui vitae id excepturi similique, tempore asperiores
        laborum.
      </div>
    </div>
  );
};

export default MyFile;
