import React, { useEffect } from "react";

const Counter = ({ count, data }) => {

  const handleCounter = () => {
    console.log("handle counter called");
  };

  const handleData = () => {
    console.log("handle data called");
  };


  useEffect(() => {
    handleData();
  }, []);


  useEffect(() => {
    handleCounter();
  },[]);

  
  return (
    <div>
      <h2>Counter Value : {count}</h2>
      <h2>Counter Value : {data}</h2>
    </div>
  );
};

export default Counter;
