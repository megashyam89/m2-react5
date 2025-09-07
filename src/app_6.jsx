import React, { useState } from "react";

function CountryDropdown() {
 
  const [country, setCountry] = useState("");


  const handleChange = (event) => {
    setCountry(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Country Selection</h2>

      <select
        value={country}        
        onChange={handleChange} 
        style={{ padding: "5px", fontSize: "16px" }}
      >
        <option value="">-- Select Country --</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="UK">UK</option>
        <option value="Australia">Australia</option>
      </select>

      <div style={{ marginTop: "10px" }}>
        <strong>Selected Country:</strong> {country || "None"}
      </div>
    </div>
  );
}

export default CountryDropdown;

