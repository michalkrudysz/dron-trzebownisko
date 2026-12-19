import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { getMountElement } from "./utils/getMountElement";
import "./index.scss";

getMountElement("loading")
  .querySelector("time")
  ?.append(` – ${new Date().getFullYear()}`);
createRoot(getMountElement("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
