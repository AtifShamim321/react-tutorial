import React from "react";
import styled from 'styled-components'
const App = () => {

  // const Heading=styled.h1`
  // color:white;
  // border:2px solid black;
  // border-radius:5px;
  // width:400px;
  // text-align:center;
  // background-color:red
  // `

const Heading=styled.h1({
  color:'yellow',
  backgroundColor:'black',
  border:'2px solid black',
  borderRadius:'10px',
  width:'450px',
  textAlign:'center'
}) 

const Button=styled.button({
  color:'red',
  fontWeight:'bolder',
  height:'50px',
  width:'90px',
  backgroundColor:'aqua',
  border:'2px solid black',
  borderRadius:'20px'
})
  return (
    <div>
      <h2>Styled Components in React.Js</h2>
      <Heading>This is a Heading</Heading>
      <Heading>Hello Heading</Heading>
      <Button>Console</Button>
    </div>
  );
};

export default App;
