import React, { useReducer } from "react";
import { data } from "react-router";

const emptyData = {
  name: "",
  password: "",
  email: "",
  city: "",
  address: "",
};

const reducer = (data, action) => {
  return { ...data, [action.type]: action.val };
};

const App = () => {
  const [state, dispatch] = useReducer(reducer, emptyData);
  console.log(state);
  return (
    <div>
      <h2>Use Reducer</h2>
      <input
        type="text"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "name" })
        }
        placeholder="Enter Name : "
      />
      <br />
      <br />
      <input
        type="text"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "password" })
        }
        placeholder="Enter Password : "
      />
      <br />
      <br />
      <input
        type="text"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "email" })
        }
        placeholder="Enter Email : "
      />
      <br />
      <br />
      <input
        type="text"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "city" })
        }
        placeholder="Enter City : "
      />
      <br />
      <br />
      <input
        type="text"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "address" })
        }
        placeholder="Enter Address : "
      />
      <br />
      <br />

      <ul>
        <li>Name : {state.name}</li>
        <li>Password : {state.password}</li>
        <li>EMail : {state.email}</li>
        <li>City : {state.city}</li>
        <li>Address : {state.address}</li>
      </ul>
    </div>
  );
};

export default App;
