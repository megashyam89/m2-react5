import React, { useState } from "react";

function MultiInputForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Multi-Input Form</h2>
      <form>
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
      </form>

      <div>
        <h3>Entered Values:</h3>
        <p>Name: {formData.name}</p>
        <p>Email: {formData.email}</p>
      </div>
    </div>
  );
}

export default MultiInputForm;
