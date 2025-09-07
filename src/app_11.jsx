import React, { useState } from "react";

function BioTextarea() {
 
  const [bio, setBio] = useState("");

  const handleChange = (event) => {
    setBio(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bio Textarea with Character Counter</h2>

      <textarea
        value={bio}             
        onChange={handleChange} 
        placeholder="Write your bio..."
        rows={5}
        cols={50}
        style={{ padding: "10px", fontSize: "16px" }}
      />

      <div style={{ marginTop: "10px" }}>
        <strong>Character Count:</strong> {bio.length}
      </div>
    </div>
  );
}

export default BioTextarea;

