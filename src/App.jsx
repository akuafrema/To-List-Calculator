import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import ToDo from "./components/ToDo";
import Calculator from "./components/Calculator";
import Home from "./components/Home";

function App() {
  return (
    // <HashRouter>
      <Routes>
        <Route path="/" element={< Home/>} />
        <Route path="/todo" element={<ToDo />} />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>
    // </HashRouter>
  );
}

export default App;
