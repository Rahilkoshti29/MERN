import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import AddMedicinePage from "./pages/AddMedicinePage.jsx";
import ViewMedicinesPage from "./pages/ViewMedicinesPage.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
const myroutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "add", element: <AddMedicinePage /> },
      { path: "view", element: <ViewMedicinesPage /> },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={myroutes} />
  </StrictMode>,
);
