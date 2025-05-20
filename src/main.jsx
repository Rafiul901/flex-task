import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Home from './Components/Home.jsx';
import AddTask from './Components/AddTask.jsx';
import BrowsTasks from './Components/BrowsTasks.jsx';
import MyPostTasks from './Components/MyPostTasks.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
    children:[

      {
        path:'/add',
        element:<AddTask></AddTask>
      },
      {
        path:'/brows',
        element:<BrowsTasks></BrowsTasks>
      },
      {
        path:'/posts',
        element:<MyPostTasks></MyPostTasks>
      },
    ]
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
