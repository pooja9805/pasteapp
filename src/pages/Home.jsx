import { useState } from "react";
import PasteForm from "../components/PasteForm";
import PasteList from "../components/PasteList";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [editPaste, setEditPaste] = useState(null);
  const [search, setSearch] = useState("");

  return (
    <div className="container">
      <PasteForm editPaste={editPaste} setEditPaste={setEditPaste} />
      <SearchBar search={search} setSearch={setSearch} />
      <PasteList search={search} onEdit={setEditPaste} />
    </div>
  );
};

export default Home;
