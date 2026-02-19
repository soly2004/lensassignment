import React from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainLayout from './pages/MainLayout/MainLayout'
import Home from './pages/Home/Home'
import Blog from './pages/Blog/Blog'
import AboutUs from './pages/AboutUs/AboutUs'
import {createBrowserRouter,RouterProvider}from 'react-router-dom';

import NotFound from './pages/NotFound/NotFound';

let x =createBrowserRouter([
  {path:'',element:<MainLayout/>,children:[
    { path:'',element:<Home/> },
    { path:'blog',element:<Blog/>,}  ,
    { path:'AboutUs',element:<AboutUs/>},
     {path:'*',element:<NotFound/>} 
]}
])



function App() {
  return(
  <RouterProvider router={x}></RouterProvider>
)}

export default App
