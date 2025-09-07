import React, { useState } from "react";

function PasswordLength() {
  
  const [password, setPassword] = useState("");


  const handleChange = (event) => {
    setPassword(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Password Input Example</h2>

      <input
        type="password"
        value={password}          
        onChange={handleChange}   
        placeholder="Enter your password"
        style={{ padding: "5px", fontSize: "16px" }}
      />

      <div style={{ marginTop: "10px" }}>
        <strong>Password Length:</strong> {password.length} characters
      </div>
    </div>
  );
}

export default PasswordLength;
