import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  function changeColor() {
    const colors = ["red", "blue", "green", "yellow", "pink", "orange"];
    const randomIndex = Math.floor(Math.random() * colors.length);
    setColor(colors[randomIndex]);
  }

  return (
    <div
      style={{
        backgroundColor: color,
        height: "200px",
        padding: "20px",
      }}
    >
      <h2>Current Color: {color}</h2>
      <button onClick={changeColor}>
        Change Color
      </button>
    </div>
  );
}

export default ColorChanger;