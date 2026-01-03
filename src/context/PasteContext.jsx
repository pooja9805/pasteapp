import { createContext, useContext, useEffect, useState } from "react";

const PasteContext = createContext();

export const PasteProvider = ({ children }) => {
  const [pastes, setPastes] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("pastes")) || [];
    setPastes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("pastes", JSON.stringify(pastes));
  }, [pastes]);

  const addPaste = (paste) => {
    setPastes([paste, ...pastes]);
  };

  const updatePaste = (updatedPaste) => {
    setPastes(pastes.map(p => p.id === updatedPaste.id ? updatedPaste : p));
  };

  const deletePaste = (id) => {
    setPastes(pastes.filter(p => p.id !== id));
  };

  return (
    <PasteContext.Provider value={{ pastes, addPaste, updatePaste, deletePaste }}>
      {children}
    </PasteContext.Provider>
  );
};

export const usePaste = () => useContext(PasteContext);
