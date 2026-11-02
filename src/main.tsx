import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { FlipBar } from "./lab/flip-bar";
import { LabIndex } from "./lab/lab-index";
import { LabRoute } from "./lab/lab-route";
import { LAB_ROUTE } from "./lab/routes";
import "./styles/reset.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("index.html needs a #root element");
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`${LAB_ROUTE}/direction`} replace />} />
        <Route path={LAB_ROUTE} element={<LabIndex />} />
        <Route path={`${LAB_ROUTE}/:id`} element={<LabRoute />} />
      </Routes>
      <FlipBar />
    </BrowserRouter>
  </StrictMode>,
);
