import React from "react";
import College from "./College";

const App = () => {
  const collegeData = [
    {
      name: "IET Alwar",
      city: "Alwar",
      website: "www.iet.com",
      student: [
        {
          name: "Atif Shamim",
          age: 24,
          email: "atif@1242",
        },
        {
          name: "Arbaz Tomer",
          age: 22,
          email: "arbaz@9045",
        },
        {
          name: "Talib Khan",
          age: 18,
          email: "talib@9078",
        },
      ],
    },
    {
      name: "IIT Delhi",
      city: "Delhi",
      website: "www.iit.com",
      student: [
        {
          name: "Rajeev Kumar",
          age: 24,
          email: "rajeev@1242",
        },
        {
          name: "Nishant Pal",
          age: 22,
          email: "nishant@9045",
        },
        {
          name: "Vinay Sharma",
          age: 28,
          email: "vinay@9078",
        },
      ],
    },
    {
      name: "KSIT Hisar",
      city: "Hisar",
      website: "www.ksit.com",
      student: [
        {
          name: "Shadan Tyagi",
          age: 24,
          email: "shadan@1242",
        },
        {
          name: "Ujjwal Kumar",
          age: 22,
          email: "ujjwal@9045",
        },
        {
          name: "Asif Shamim",
          age: 18,
          email: "asif@9078",
        },
      ],
    },
  ];
  return (
    <div>
      <h2>Nested Looping With Component</h2>
      {collegeData.map((college, index) => {
        return (
          <div key={index}>
           <College college={college}/>
          </div>
        );
      })}
    </div>
  );
};

export default App;
