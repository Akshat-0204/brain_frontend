import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Homepage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import SharedPage from "./pages/sharedPage";
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/Homepage" element={<Homepage />} />
          <Route path="/" element={<RegisterPage />} />
          <Route path="/share/:id" element={<SharedPage />} />
          <Route path="*" element={<Navigate to="/Homepage" />} />
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
