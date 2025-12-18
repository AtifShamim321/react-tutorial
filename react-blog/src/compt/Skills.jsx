import React, { useState } from "react";

const Skills = () => {
    const[skills,setSkills]=useState([])

    const handleSkills=(e)=>{
        if(e.target.checked){
            setSkills([...skills,e.target.value])
        }else{
            setSkills([skills.filter((item)=>item!=e.target.value)])
        }
    }
  return (
    <div>
      <h3>Select your Skills</h3>

      <input onChange={handleSkills} type="checkbox" id="php" value={"php"} name="language" />
      <label htmlFor="php">PHP</label>

      <br />
      <br />

      <input onChange={handleSkills} type="checkbox" id="js" value={"js"} name="language" />
      <label htmlFor="js">JS</label>

      <br />
      <br />

      <input onChange={handleSkills} type="checkbox" id="node" value={"node"} name="language" />
      <label htmlFor="node">Node</label>

      <br />
      <br />

      <input onChange={handleSkills} type="checkbox" id="java" value={"java"} name="language" />
      <label htmlFor="java">Java</label>


      <h2>{skills.toString()}</h2>
    </div>
  );
};

export default Skills;
