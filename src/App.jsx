import Home from './Home.jsx'
import About from './about.jsx'
import Contact from './Contact.jsx'
import Nav from './Nav.jsx'
import './header.css'
import './App.css'
import Person from './Parent/Parent.jsx'
import Child from './Child/Child.jsx'
import AllProducts from './AllProdects/AllProducts.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout.jsx'
import Web from './Web.jsx'
import Mobile from './Mobile.jsx'

import { Children } from 'react'
import Gallary from './Gallaty/Gallary.jsx'

function App() {
  const personData = {
    name: 'Ammar',
    age: 20,
    salary: 1000,
  }

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'contact', element: <Contact /> },
        { path: 'child', element: <Person /> },
        { path: 'allproducts', element: <AllProducts /> },
        { path: 'Gallary', element: <Gallary /> , children:[
          { path:'web' , element:<Web/>},
          { path:'mobile' , element:<Mobile/>}
        ]},

      ],
    },
  ])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
