import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import CollegeSearchApp from "./components/collegeSearch.jsx";
import App from "./route.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
