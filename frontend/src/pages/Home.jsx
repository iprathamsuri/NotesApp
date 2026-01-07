import { useContext, useState } from "react";
import { NoteContext } from "../Context/NoteContext";
import "./Home.css";

const Home = () => {
  const { notes, loading, deleteNote, updateNote } = useContext(NoteContext);
  const [editingNote, setEditingNote] = useState(null);

  if (loading) return <p className="loading">Loading...</p>;

  const handleUpdate = async () => {
    await updateNote(editingNote._id, {
      title: editingNote.title,
      content: editingNote.content,
    });
    setEditingNote(null);
  };

  return (
    <>
      <div className="container">
        {notes.map((note) => (
          <div key={note._id} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>

            <div className="note-actions">
              <button
                className="edit-btn"
                onClick={() => setEditingNote(note)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteNote(note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editingNote && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Edit Note</h2>

            <input
              type="text"
              value={editingNote.title}
              onChange={(e) =>
                setEditingNote({ ...editingNote, title: e.target.value })
              }
            />

            <textarea
              value={editingNote.content}
              onChange={(e) =>
                setEditingNote({ ...editingNote, content: e.target.value })
              }
            />

            <div className="modal-actions">
              <button onClick={handleUpdate}>Save</button>
              <button
                className="cancel"
                onClick={() => setEditingNote(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
