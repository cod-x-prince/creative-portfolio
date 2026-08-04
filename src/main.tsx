import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import AppErrorBoundary from "./components/system/AppErrorBoundary";
import ConnectionGate from "./components/system/ConnectionGate";

import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppErrorBoundary>
      <ConnectionGate>
        <App />
      </ConnectionGate>
    </AppErrorBoundary>
  </StrictMode>,
);
