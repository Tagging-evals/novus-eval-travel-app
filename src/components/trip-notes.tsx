import { useState } from "react";

export function TripNotes() {
  const [notes, setNotes] = useState<string[]>([]);
  return (
    <section className="trip-notes">
      <h2>Trip notes</h2>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
      <button className="btn" type="button" onClick={() => setNotes([...notes, "New note"])}>
        Add note
      </button>
      <button className="btn" type="reset" onClick={() => setNotes([])}>
        Clear notes
      </button>
    </section>
  );
}
