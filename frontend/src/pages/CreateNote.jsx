import { useContext, useState } from "react";
import { NoteContext } from "../Context/NoteContext";
import { useNavigate } from "react-router-dom";
import "./CreateNote.css";

const CreateNote = () => {
  const { createNote } = useContext(NoteContext);
  const navigate = useNavigate();

  const [note, setNote] = useState({
    title: "",
    content: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createNote(note);
    navigate("/");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Create Note</h2>

      <input
        type="text"
        placeholder="Title"
        value={note.title}
        onChange={(e) =>
          setNote({ ...note, title: e.target.value })
        }
        required
      />

      <textarea
        placeholder="Content"
        value={note.content}
        onChange={(e) =>
          setNote({ ...note, content: e.target.value })
        }
        required
      />

      <button type="submit">Save</button>
    </form>
  );
};

export default CreateNote;
