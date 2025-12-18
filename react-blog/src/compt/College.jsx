import React from "react";

const College = () => {
    let collegeNames=['IET','DU','IIT','NIT','MIT','AMU']
  return (
    <div>
     
      <p>College : {collegeNames.map((val,index)=>{
        return <li className="ml-15" key={index}>{val}</li>
      })}</p>
    </div>
  );
};

export default College;
