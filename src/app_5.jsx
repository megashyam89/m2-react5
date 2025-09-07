import React, { useState } from "react";

function GenderSelection() {
  // State to store selected gender
  const [gender, setGender] = useState("");

  // Handle radio button change
  const handleChange = (event) => {
    setGender(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gender Selection</h2>

      <label style={{ marginRight: "10px" }}>
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={gender === "Male"}  
          onChange={handleChange}
        />{" "}
        Male
      </label>

      <label>
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={gender === "Female"} 
          onChange={handleChange}
        />{" "}
        Female
      </label>

      <div style={{ marginTop: "10px" }}>
        <strong>Selected Gender:</strong> {gender || "None"}
      </div>
    </div>
  );
}

export default GenderSelection;
