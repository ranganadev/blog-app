import type { RouteObject } from "react-router-dom"
import Layout from "../Layouts/Layout"
import Home from "@/pages/Home"
import About from "@/pages/About"
import Blog from "@/pages/Blog"
import Contact from "@/pages/Contact"

// Define all routes here
export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,       // Layout wraps all child routes
    children: [
      { index: true, element: <Home /> },   // "/" route
      { path: "about", element: <About /> },
      { path: "blog", element: <Blog /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]
