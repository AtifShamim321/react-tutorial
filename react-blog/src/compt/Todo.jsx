import React, { useState } from "react";

const ToDo = () => {
  const [name, setName] = useState("");

  const control = (e) => {
    setName(e.target.value);
  };
  return (
    <div>
      <h3>Atif's Todo</h3>

      <input type="text" placeholder="Enter Car Name : " onChange={control} />
      <br />
      <p>
        Car Name :<span style={{ color: "red" }}> {name}</span>
      </p>
      <div className="card text-center bg-gray-800 text-white mt-10 mb-10 rounded-4xl">
        <img className="rounded-4xl"
          style={{ height: "auto", width: "350px" }}
          src="https://www.spinny.com/blog/wp-content/uploads/2024/09/videoframe_0.webp"
          alt=""
        />
        <ul>
          <li>Invent new Traffic Rules</li>
          <li>Rehearse a movie scene</li>
          <li>Improve the spectrum technology</li>
        </ul>
      </div>

      <button className="text-white font-bold  bg-black w-20 h-10 border-0.5 rounded-2xl">
        Click
      </button>
    </div>
  );
};

export default ToDo;
