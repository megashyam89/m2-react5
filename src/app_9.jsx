import React, { useState } from "react";

function DisabledSubmitForm() {
 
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

 
  const isFormValid = formData.name.trim() !== "" && formData.email.trim() !== "";

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Disabled Submit Button Example</h2>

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

        <button
          type="submit"
          disabled={!isFormValid}  
          style={{
            padding: "5px 10px",
            fontSize: "16px",
            cursor: isFormValid ? "pointer" : "not-allowed"
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default DisabledSubmitForm;
