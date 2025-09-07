import React, { useState } from "react";

function ResetFormExample() {

  const initialState = { name: "", email: "" };


  const [formData, setFormData] = useState(initialState);


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };


  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}`);
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reset Form Example</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Name:{" "}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              style={{ padding: "5px", fontSize: "16px" }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Email:{" "}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{ padding: "5px", fontSize: "16px" }}
            />
          </label>
        </div>

        <button type="submit" style={{ padding: "5px 10px", fontSize: "16px", marginRight: "10px" }}>
          Submit
        </button>

        <button
          type="button"
          onClick={handleReset}  
          style={{ padding: "5px 10px", fontSize: "16px" }}
        >
          Reset
        </button>
      </form>
    </div>
  );
}

e
