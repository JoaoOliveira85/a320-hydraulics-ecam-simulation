import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { App, Cockpit, Shell } from "components";
import "styles/base.scss";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <Shell>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/cockpit" element={<Cockpit />} />
        </Routes>
      </Shell>
    </Router>
  </StrictMode>,
);
