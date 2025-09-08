import React from 'react'
import {
  createBrowserRouter,
} from "react-router-dom"
import Home from '../pages/Home/Home';
import Login from '../pages/login/register/Login';
import Registration from '../pages/login/register/Registration';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Registration/>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
]);

export default router
