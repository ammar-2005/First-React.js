import React from 'react'
import App from './App'
import './header.css'

export default function Nav() {
  return (
     <> 
     <header className="header container">
      <nav className='nav'>
        <div className="logo">
            {/* <h1>logo</h1> */}
            <img src="../src/assets/vite.svg" alt="" />

        </div>
        <div className="nav-links">
           <a href="">Home</a>
           <a href="">About</a>
           <a href="">Contact</a>
           <a href="">Home</a>
           <a href="">About</a>
           <a href="">Contact</a>
          

        </div>
        <div className="user">
            
            <img src="../src/assets/react.svg" alt="" />
        </div>
        </nav>   
     </header>
      
    
    </>
  )
}
