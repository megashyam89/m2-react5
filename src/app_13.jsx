import React, { useState } from "react";

function EmailValidationForm() {

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;
    setEmail(value);

    if (value && !value.includes("@")) {
      setError("Invalid email: must contain '@'");
    } else {
      setError(""); 
    }
  };


  const handleSubmit = (event) => {
    event.preventDefault();
    if (!error && email) {
      alert(`Email submitted: ${email}`);
    } else {
      alert("Please enter a valid email.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Email Validation Example</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Email:{" "}
            <input
              type="email"
              value={email}           
              onChange={handleChange} 
              placeholder="Enter your email"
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

export default EmailValidationForm;
