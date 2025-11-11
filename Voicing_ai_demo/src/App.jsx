import React from "react";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Enterprise from "./Pages/Enterprise";
import Resources from "./Pages/Resources";
import UseCase from "./Pages/UseCase";
import Technology from "./Pages/Technology";
import Contact from "./Pages/Contact";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Enterprise" element={<Enterprise />} />
        <Route path="/Resources" element={<Resources />} />
        <Route path="/UseCase" element={<UseCase />} />
        <Route path="/Technology" element={<Technology />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;
