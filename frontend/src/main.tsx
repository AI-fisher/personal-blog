import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "lxgw-wenkai-webfont/lxgwwenkai-regular.css";
import "./styles/global.scss";
import router from "./router";

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
