import { Link } from "react-router-dom";
import { usePaste } from "../context/PasteContext";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const PasteList = ({ search, onEdit }) => {
  const { pastes, deletePaste } = usePaste();

  const filtered = pastes.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard");
  };

  return (
    <div className="paste-list">
      <h2>All Pastes</h2>

      {filtered.length === 0 ? (
        <p className="empty">No Data Found</p>
      ) : (
        filtered.map(paste => (
          <div className="paste-card" key={paste.id}>
            <h3>{paste.title}</h3>

            <SyntaxHighlighter language="javascript" style={oneDark}>
              {paste.content}
            </SyntaxHighlighter>

            <small>{paste.createdAt}</small>

            <div className="actions">
              <button onClick={() => copyText(paste.content)}>Copy</button>
              <button onClick={() => onEdit(paste)}>Edit</button>
              <button onClick={() => deletePaste(paste.id)}>Delete</button>
              <Link to={`/paste/${paste.id}`}>
                <button>View</button>
              </Link>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default PasteList;
