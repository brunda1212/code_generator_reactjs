import React, { useState } from "react";
import "./App.css";

function App() {
  const [code, setCode] = useState("");

  const generateCode = () => {
  const randomCode = Math.floor(Math.random() * 900000);

    setCode(randomCode);
  };

  return (
    <div className="app">
      <h1>Random Code Generator</h1>
      <input type="text" value={code} readOnly placeholder="Click Generate" />
      <button onClick={generateCode}>Generate Random Code</button>
    </div>
  );
}

export default App;
