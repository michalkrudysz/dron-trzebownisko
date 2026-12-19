import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { getMountElement } from "./utils/getMountElement";
import "./index.scss";

createRoot(getMountElement("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
