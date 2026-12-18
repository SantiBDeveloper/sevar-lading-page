import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import App from "./App";
import "./index.css";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App pathname={window.location.pathname} />
  </React.StrictMode>
);

if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  // Development only: there is no prerendered HTML, so the browser could not
  // scroll to the section in the URL by itself.
  const root = createRoot(container);
  flushSync(() => root.render(app));
  if (window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }
}

// Tells the inline script in index.html that the app took over the page
window.__appReady = true;
