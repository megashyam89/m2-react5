import React, { useState } from "react";

function ControlledInput() {

  const [inputValue, setInputValue] = useState("");


  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Controlled Input Example</h2>
      <input
        type="text"
        value={inputValue} 
        onChange={handleChange} 
        placeholder="Type something..."
        style={{ padding: "5px", fontSize: "16px" }}
      />
      <p>Current Input: {inputValue}</p>
    </div>
  );
}

export default ControlledInput;


