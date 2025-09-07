import React, { useState } from "react";

function CheckboxExample() {
  const [isChecked, setIsChecked] = useState(false);
  const handleChange = (event) => {
    setIsChecked(event.target.checked);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkbox Example</h2>
      
      <label>
        <input
          type="checkbox"
          checked={isChecked}  
          onChange={handleChange} 
        />{" "}
        I agree
      </label>

      <div style={{ marginTop: "10px" }}>
        <strong>Status:</strong> {isChecked ? "Checked ✅" : "Not Checked ❌"}
      </div>
    </div>
  );
}

export default CheckboxExample;
