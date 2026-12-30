import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppProvider } from "./context/AppContext";
import "./index.css";
import "./pwa";
import startFresh from "./data/startFresh";

startFresh();

// Ask the browser not to clear this site's data when space runs low.
navigator.storage?.persist?.();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider><App /></AppProvider>
  </React.StrictMode>
);
