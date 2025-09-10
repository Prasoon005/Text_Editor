import React, { useState } from "react";

export default function Text_Area({ heading = "default_heading", Mode, showalert }) {
  const [text, setText] = useState("");

  const handleRemoveSpaces = () => {
    let newText = text.split(/[ ]+/).join(" ");
    setText(newText.trim());
    showalert("Removed extra spaces", "success");
  };

  const handleTextCopy = () => {
    navigator.clipboard.writeText(text);
    showalert("Text copied!", "success");
  };

  const handleCapitalizeWords = () => {
    let newText = text
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    setText(newText);
    showalert("Capitalized words", "success");
  };

  const handleClearText = () => {
    setText("");
    showalert("Text cleared", "success");
  };

  const handleUpperCase = () => {
    setText(text.toUpperCase());
    showalert("Converted to Uppercase", "success");
  };

  const handleLowerCase = () => {
    setText(text.toLowerCase());
    showalert("Converted to Lowercase", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <h1 className={`text-${Mode === "light" ? "dark" : "light"}`}>{heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          id="Text_area"
          rows="10"
          value={text}
          onChange={handleOnChange}
          placeholder="Enter your text here..."
          style={{
            backgroundColor: Mode === "dark" ? "grey" : "white",
            color: Mode === "dark" ? "white" : "black",
            border: `2px solid ${Mode === "dark" ? "white" : "black"}`
          }}
        />
      </div>

      <div className="mb-3">
        <button className="btn btn-primary mx-2" onClick={handleUpperCase}>Uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLowerCase}>Lowercase</button>
        <button className="btn btn-primary mx-2" onClick={handleCapitalizeWords}>Capitalize</button>
        <button className="btn btn-danger mx-2" onClick={handleClearText}>Clear</button>
        <button className="btn btn-primary mx-2" onClick={handleTextCopy}>Copy Text</button>
        <button className="btn btn-primary mx-2" onClick={handleRemoveSpaces}>Remove Extra Space</button>
      </div>

      <div className={`container text-${Mode === "light" ? "dark" : "light"}`}>
        <h2>Text Summary</h2>
        <p>{text.split(/\s+/).filter(el => el.length !== 0).length} Words and {text.length} Characters</p>
        <p><b>Reading Time Required:</b> {0.008 * text.split(/\s+/).filter(el => el.length !== 0).length} minutes</p>
        <h2>Preview</h2>
        <p>{text.length ? text : "Type something to preview"}</p>
      </div>
    </>
  );
}
