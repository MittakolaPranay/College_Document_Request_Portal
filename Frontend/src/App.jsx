import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import StudentDashboard from "./Pages/StudentDashboard";
import AdminDashboard from "./Pages/AdminDashboard";
import "./App.css";
function App() {

  let route = createBrowserRouter([
    {
      path : "/",
      element : <Home/>
    },
    {
      path : "/student",
      element : <StudentDashboard />
    },
    {
      path : "/admin",
      element : <AdminDashboard />
    }

  ])

  return <div className="app text-white conatainer-xxl bb-gutter bd-layout  ">
    <RouterProvider router={route}/>
  </div>
}

export default App;