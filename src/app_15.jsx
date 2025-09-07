import React, { useState } from "react";

function LivePreviewForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    bio: ""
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
      <h2>Live Preview Form</h2>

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
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Bio:{" "}
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write something about yourself..."
              rows={4}
              cols={50}
              style={{ padding: "10px", fontSize: "16px" }}
            />
          </label>
        </div>
      </form>

      <div style={{ marginTop: "20px" }}>
        <h3>Live Preview:</h3>
        <p><strong>Name:</strong> {formData.name || "N/A"}</p>
        <p><strong>Email:</strong> {formData.email || "N/A"}</p>
        <p><strong>Age:</strong> {formData.age || "N/A"}</p>
        <p><strong>Bio:</strong> {formData.bio || "N/A"}</p>
      </div>
    </div>
  );
}

export default LivePreviewForm;
