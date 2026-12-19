import "./App.css";
import Free from "./free";
import { BrowserRouter } from "react-router";
import AppRoutes from "./components/10_ReactRouter/ApplicationDetails/AppRoutes";
import Apps from "./components/10_ReactRouter/ApplicationDetails/Apps";

function App() {
  return (
    <BrowserRouter>
      <Apps />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
