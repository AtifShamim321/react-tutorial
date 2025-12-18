import React, { useEffect } from "react";


const Counter = ({ count, data }) => {
  useEffect(() => {
    console.log("mounting phase only");
  }, []);

  useEffect(() => {
    console.log("update phase only");
  }, []);

  useEffect(() => {
    return () => {
      console.log("unmount phase only");
    };
  }, []);

  return (
    <div>
      <h2>Counter Value : {count}</h2>
      <h2>Data Value : {data}</h2>

      
    </div>
  );
};

export default Counter;
