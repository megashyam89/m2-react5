import React, { useState } from "react";

function AgeInput() {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;

    
    if (/^\d*$/.test(value)) {
      setAge(value);
      setError(""); 
    } else {
      setError("Please enter numbers only");
    }
  };

  
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!error && age) {
      alert(`Age submitted: ${age}`);
    } else {
      alert("Please enter a valid age.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Age Input Example</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Age:{" "}
            <input
              type="text"             
              value={age}            
              onChange={handleChange}
              placeholder="Enter your age"
              style={{ padding: "5px", fontSize: "16px" }}
            />
          </label>
        </div>

        {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}

        <button type="submit" style={{ padding: "5px 10px", fontSize: "16px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default AgeInput;
