import React from 'react'
import { FaShieldAlt } from "react-icons/fa";
const Navbar = () => {
  return (
    <div>
       <nav className="navbar">
      <div className="logo">
        <FaShieldAlt className="logo-icon" />
        <h2>SafeHire AI</h2>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
      </ul>
    </nav>
    </div>
  )
}

export default Navbar
