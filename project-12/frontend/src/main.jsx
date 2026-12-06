import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.jsx"
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.js"
import { createBrowserRouter, RouterProvider } from "react-router" //add
import HomePage from "./pages/HomePage.jsx" //add
import AddCoursePage from "./pages/AddCoursePage.jsx" //add
import ViewCoursesPage from "./pages/ViewCoursesPage.jsx" //add
import PageNotFound from "./pages/PageNotFound.jsx" //add
import EditCoursesPage from "./pages/EditCoursesPage.jsx"
import ViewCourses from "./pages/ViewCourses.jsx"


const myroutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "add", element: <AddCoursePage /> },
     // { path: "view", element: <ViewCoursesPage /> },
      { path: "view", element: <ViewCourses/> },
      { path: "edit/:id", element: <EditCoursesPage /> },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={myroutes} />
  </StrictMode>,
)
