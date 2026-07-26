import React from 'react'
import './header.css'
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <>
      <header className="header container">
        <nav className='nav'>
          <div className="logo">
            <img src="../src/assets/vite.svg" alt="" />
          </div>

          <div className="nav-links">
            <ul className='flex gap-4'>
              <li><Link to='/'>Home</Link></li>
              <li><Link to='/about'>About</Link></li>
              <li><Link to='/contact'>Contact</Link></li>
              <li><Link to='/allproducts'>AllProducts</Link></li>
              <li><Link to='/Gallary'>Gallary</Link></li>
            </ul>
          </div>

          <div className="user">
            <img src="../src/assets/react.svg" alt="" />
          </div>
        </nav>
      </header>
    </>
  )
}
