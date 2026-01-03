import { useEffect, useState } from "react";
import { usePaste } from "../context/PasteContext";

const PasteForm = ({ editPaste, setEditPaste }) => {
  const { addPaste, updatePaste } = usePaste();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editPaste) {
      setTitle(editPaste.title);
      setContent(editPaste.content);
    }
  }, [editPaste]);

  const handleSubmit = () => {
    if (!title || !content) return alert("Fill all fields");

    if (editPaste) {
      updatePaste({ ...editPaste, title, content });
      setEditPaste(null);
    } else {
      addPaste({
        id: Date.now().toString(),
        title,
        content,
        createdAt: new Date().toLocaleString(),
      });
    }

    setTitle("");
    setContent("");
  };

  return (
    <div className="paste-form">
      <div className="top-bar">
        <select><option>Code</option></select>
        <select><option>1 Month</option></select>
        <select><option>Public</option></select>
        <button onClick={handleSubmit}>
          {editPaste ? "Update Paste" : "Create Paste"}
        </button>
      </div>

      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Write code here..." value={content} onChange={e => setContent(e.target.value)} />
    </div>
  );
};

export default PasteForm;
