import { useState } from "react";

function NoteItem({ note, deleteNote, editNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(note.text);

  const saveEdit = () => {
    if (newText.trim() === "") return;

    editNote(note.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="note-item">
      {isEditing ? (
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <div className="note-content">
          <p>{note.text}</p>
          <small>{note.date}</small>
        </div>
      )}

      <div className="buttons">
        {isEditing ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}

        <button onClick={() => deleteNote(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteItem;