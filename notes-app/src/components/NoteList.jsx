import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote, editNote }) {
  if (notes.length === 0) {
    return <h2>No Notes Found</h2>;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      ))}
    </div>
  );
}

export default NoteList;

