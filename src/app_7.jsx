import React, { useState } from "react";

function FormSubmitExample() {
 
  const [formData, setFormData] = useState({
    name: "",
    age: ""
  });


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  
  const handleSubmit = (event) => {
    event.preventDefault(); 
    alert(`Name: ${formData.name}\nAge: ${formData.age}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Form Submit Example</h2>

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
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Age:{" "}
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age"
              style={{ padding: "5px", fontSize: "16px" }}
              required
            />
          </label>
        </div>

        <button type="submit" style={{ padding: "5px 10px", fontSize: "16px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormSubmitExample;
