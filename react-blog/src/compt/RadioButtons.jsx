import { useState } from "react";

const App = () => {
  const [gender, setGender] = useState("");

  const handleGender = (e) => {
    setGender(e.target.value);
  };

  const [city, setCity] = useState("");

  const handleCity = (e) => {
    setCity(e.target.value);
  };
  
  return (
    <div>
      <h2>Selected Gender : {gender}</h2>
      <label htmlFor="male">Male</label>
      <input
        type="radio"
        id="male"
        name="gender"
        value={"male"}
        onChange={handleGender}
      />

      <label htmlFor="female">Female</label>
      <input
        type="radio"
        name="gender"
        id="female"
        value={"female"}
        onChange={handleGender}
      />
      <hr />
      <h2>Selected City : {city}</h2>
      <label htmlFor="city">Select City: </label>
      <select name="city" id="city" onChange={handleCity}>
        <option value="bangalore">Bangalore</option>
        <option value="chennai">Chennai</option>
        <option value="noida">Noida</option>
        <option value="chicago">Chicago</option>
        <option value="california">California</option>
        <option value="seattle">Seattle</option>
        <option value="helsinki">Helsinki</option>
      </select>
    </div>
  );
};

export default App;
