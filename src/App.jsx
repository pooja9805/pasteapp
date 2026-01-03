import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ViewPaste from "./pages/ViewPaste";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/paste/:id" element={<ViewPaste />} />
    </Routes>
  );
};

export default App;
