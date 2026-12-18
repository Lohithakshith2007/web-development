import { useState } from "react";
import "./App.css";
import Free from "./free";
import { BrowserRouter } from "react-router";
import Application from "./components/10_ReactRouter/DynamicRoute";

function App() {
  return (
    <BrowserRouter>
      <Application />
    </BrowserRouter>
  );
}

export default App;
