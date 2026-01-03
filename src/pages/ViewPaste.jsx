import { useParams } from "react-router-dom";
import { usePaste } from "../context/PasteContext";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const ViewPaste = () => {
  const { id } = useParams();
  const { pastes } = usePaste();

  const paste = pastes.find(p => p.id === id);

  if (!paste) return <p>Paste not found</p>;

  return (
    <div className="container">
      <h2>{paste.title}</h2>
      <SyntaxHighlighter language="javascript" style={oneDark}>
        {paste.content}
      </SyntaxHighlighter>
      <small>{paste.createdAt}</small>
    </div>
  );
};

export default ViewPaste;
