import { Routes, Route } from "react-router";
import AppDetails from "./AppDetails";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="apps/:id" element={<AppDetails />} />
    </Routes>
  );
}
