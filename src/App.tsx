import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import MainPage from "./pages/MainPage";
import Navbar from "./component/Navbar";
import KnowledgeLayout from "./pages/knowledgebase/KnowledgeLayout";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<MainPage />}>
            <Route path="*" element={<div>404</div>} />
            <Route path="knowledgebase" element={<KnowledgeLayout />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
