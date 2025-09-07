import React, { useState } from "react";

function TextareaPreview() {
  const [text, setText] = useState("");


  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Textarea Live Preview</h2>
      
      <textarea
        value={text}          
        onChange={handleChange} 
        placeholder="Type something..."
        rows={5}
        cols={40}
        style={{ padding: "10px", fontSize: "16px" }}
      />

      <div style={{ marginTop: "20px" }}>
        <h3>Live Preview:</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default TextareaPreview;
