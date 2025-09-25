import React, { useState } from "react";
import Counter from "./Counter";
import Notes from "./Notes";

export default function Dashboard() {
  const [counter, setCounter] = useState(0);
  const [noteList, setNoteList] = useState(["First note", "Another note"]);

  const addNote = (text) => {
    if (text === "") return;
    setNoteList([...noteList, text]);
  };

  return (
    <div>
      <h1>My Dashboard</h1>
      <Counter
        count={counter}
        plus={() => setCounter(counter + 1)}
        minus={() => setCounter(counter - 1)}
      />
      <Notes notes={noteList} addNote={addNote} />
    </div>
  );
}
