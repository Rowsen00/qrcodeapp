import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ComputerList from "./components/ComputerList";
import ComputerDetail from "./components/ComputerDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ComputerList />} />
        <Route path="/computer/:id" element={<ComputerDetail />} />
        <Route path="*" element={
            <div className="flex justify-center items-center h-screen">404</div>
          }
        />
      </Routes>
    </Router>
  );
}
export default App;
