import { StrictMode } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import "@/styles/global.css";
import { FlipBar } from "./flip-bar";
import { LabIndex } from "./lab-index";
import { LabRoute } from "./lab-route";
import { LAB_ROUTE } from "./routes";

export function LabApp() {
  return (
    <StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path={LAB_ROUTE} element={<LabIndex />} />
          <Route path={`${LAB_ROUTE}/:id`} element={<LabRoute />} />
        </Routes>
        <FlipBar />
      </BrowserRouter>
    </StrictMode>
  );
}
