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
import Error from './Components/Error.jsx';
import Middle from './Components/Middle.jsx';
import TaskDetails from './Components/TaskDetails.jsx';
import Loader from './Components/Loader.jsx';
import AuthLayout from './Components/AuthLayout.jsx';
import Login from './Components/Login.jsx';
import SignUp from './Components/SignUp.jsx';
import AuthProvider from './Components/AuthProvider.jsx';
import Private from './Components/Private.jsx';
import Update from './Components/Update.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Loader><Home></Home></Loader>,
    loader:()=> fetch('https://backend-gray-eight-74.vercel.app/featured'),
    children:[

      
    ]
  },
  
  {
   
    element: <Loader><Middle></Middle></Loader>,
    children:[

      {
        path:'/add',
        element:<Private><AddTask></AddTask></Private>
      },
      {
        path:'/brows',
        element:<BrowsTasks></BrowsTasks>,
        loader:()=> fetch('https://backend-gray-eight-74.vercel.app/users'),
      },
      {
        path:'/posts',
        element:<Private><MyPostTasks></MyPostTasks></Private>,
        
      },
      {
        path:'/task/:id',
        element:<Private><TaskDetails></TaskDetails></Private>,
        loader:()=> fetch('https://backend-gray-eight-74.vercel.app/users'),
      },
      {
        path:'/update/:id',
        element:<Private><Update></Update></Private>,
        loader:({params})=> fetch(`https://backend-gray-eight-74.vercel.app/tasks/${params.id}`)
      }
 
    ]
  },
  {
    element:<AuthLayout></AuthLayout>,
    children:[

      {
        path:'/login',
        element:<Login></Login>
      },
      {
        path:'/signup',
        element:<SignUp></SignUp>
      },
    ]
    
  },
  

   {
    path:'*',
    element:<Loader><Error></Error></Loader>
  }


]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
     <AuthProvider><RouterProvider router={router} /></AuthProvider>
  </StrictMode>,
)
