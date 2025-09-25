import React, { useState } from "react";

export default function Notes(props) {
  const [input, setInput] = useState("");

  const handleClick = () => {
    props.addNote(input);
    setInput("");
  };

  return (
    <div>
      <h2>Notes</h2>
      <ul>
        {props.notes.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="New note..."
      />
      <button onClick={handleClick}>Add</button>
    </div>
  );
}
