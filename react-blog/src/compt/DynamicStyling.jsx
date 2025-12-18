import React, { useState } from "react";

const App = () => {
  const [cardStyle, setCardStyle] = useState({
    border: "1.5px solid #cccccc3b",
    width: "200px",
    boxShadow: "2px 2px 2px 2px gray",
    margin: "10px",
  });

  const updateTheme = (bgColor, textColor) => {
    setCardStyle({ ...cardStyle, backgroundColor: bgColor });
    setTextColor(textColor);
  };

  const [textColor, setTextColor] = useState("black");

  return (
    <div>
      <h2 style={{ color: "red" }}>Inline Style in React.Js</h2>
      <button onClick={() => updateTheme("gray", "red")}>Gray Theme</button>
      <button onClick={() => updateTheme("white", "black")}>
        Default Theme
      </button>
      <div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h4>Atif Shamim</h4>
            <p>Software Developer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
