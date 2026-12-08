import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.js"
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import AddPage from './pages/AddPage.jsx'
import ViewPage from './pages/ViewPage.jsx'
import EditPage from './pages/EditPage.jsx'
import PageNotFound from './pages/PageNotFound.jsx'

const myroutes = createBrowserRouter([
  {
    path:"/",
    element :<App/>,
    children:[
      {index:true,element:<HomePage/>},
      {path:"add",element:<AddPage/>},
      {path:"view",element:<ViewPage/>},
      {path:"edit/:id",element:<EditPage/>},
    ]
  },
  {
    path:"*",
    element:<PageNotFound/>
  }
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={myroutes}></RouterProvider>
  </StrictMode>
)
