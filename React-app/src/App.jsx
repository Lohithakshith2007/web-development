import { useState } from "react";
import "./App.css";
import Free from "./free"
import { Routes,Route } from "react-router";
import About from "./components/10_ReactRouter/MultiPageNavigation/About";
import Dashboard from "./components/10_ReactRouter/MultiPageNavigation/Dashboard";
import Login from "./components/10_ReactRouter/MultiPageNavigation/Login";
import Products from "./components/10_ReactRouter/MultiPageNavigation/Products";
import Home from "./components/10_ReactRouter/MultiPageNavigation/Home";

function App() {
  
  return (
    <>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
