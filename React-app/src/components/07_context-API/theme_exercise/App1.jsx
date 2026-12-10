import { createContext, useState } from "react";
import Dash from "./Dash";

export const ThemeContext = createContext(null);

export default function App1() {
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext.Provider value={theme}>
      <Dash />
    </ThemeContext.Provider>
  );
}
