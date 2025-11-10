import React from "react";
import { Routes, Route } from "react-router-dom";
import ToDo from "./components/ToDo";
import Calculator from "./components/Calculator";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ToDo />} />
      <Route path="/calculator" element={<Calculator />} />
    </Routes>
  );
}

export default App;

