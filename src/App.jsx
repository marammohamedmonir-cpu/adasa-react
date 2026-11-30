import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router";
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Navbar'
import Layout from './Layout'
import NotFound from './NotFound'
import Blog from './Blog'
import Home from './Home'
import About from './About';
import BlogDetails from './BlogDetails';
function App() {
  const [count, setCount] = useState(0)
const Router = createBrowserRouter(
  [
    {
      path:'/',element:<Layout/>, errorElement:<NotFound/>,
      children:[
      {index:true,element:<Home/>},
      {path:"blog",element:<Blog/>},
      {path: "blog/:slug", element: <BlogDetails />},
      {path:"about",element:<About/>}
  ]}
    
  ]
)
  return (
   <>
 <RouterProvider router={Router}/>
   </>
  )
}

export default App
