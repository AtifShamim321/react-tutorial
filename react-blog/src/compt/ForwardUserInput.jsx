/*

import React from "react";
import { forwardRef } from "react";
const UserInput = (props, ref ) => {
  return (
    <div>
      <input type="text" ref={ref} />
    </div>
  );
};

export default forwardRef(UserInput);

*/


import React from 'react'

const UserInput = (props) => {
  return (
    <div>
      <input type="text"placeholder='Enter value'ref={props.ref} />
    </div>
  )
}

export default UserInput
