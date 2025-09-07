import React, { useState } from "react";

function DefaultValuesForm() {

  const defaultData = {
    name: "Megashyam",
    email: "megashyam@123.com"
  };

  const [formData, setFormData] = useState(defaultData);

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

  return (
    <div style={{ padding: "20px" }}>
      <h2>Form with Default Values</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Name:{" "}
            <input
              type="text"
              name="name"
              value={formData.name}  
              onChange={handleChange}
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
              style={{ padding: "5px", fontSize: "16px" }}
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

export default DefaultValuesForm;
