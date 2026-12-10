import { useContext } from "react";
import { ThemeContext } from "./App1";

export default function ThemeDisplay() {
  const theme = useContext(ThemeContext);

  return <h1>the theme is {theme}</h1>;
}
