import type { ReactElement } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import LoginPage from "./pages/LoginPage"
import BrowsePage from "./pages/BrowsePage"
import AppLayout from "./layouts/AppLayout"


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: "browse", element: <BrowsePage /> }
    ]
  }
])


function App(): ReactElement {
  return (
    <RouterProvider router={appRouter} />
  )
}

export default App
