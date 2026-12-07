import React from "react";
import { ParallaxProvider } from "react-scroll-parallax";
import { hydrateRoot, createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./app/App";
import "./styles/index.css";
import { BrowserRouter } from "react-router-dom";

if (typeof document !== "undefined") {
  document.body.style.overflow = "";
}

const rootElement = document.getElementById("root");

const app = (
  <HelmetProvider>
    <BrowserRouter>
      <ParallaxProvider>
        <App />
      </ParallaxProvider>
    </BrowserRouter>
  </HelmetProvider>
);

if (rootElement.children.length > 0) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
