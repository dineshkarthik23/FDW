import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = () => {
  const [menu, setMenu] = useState("home")

  const handleScroll = (sectionId) => {
    setMenu(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLogoClick = () => {
    setMenu("home")
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className='navbar'>
      <img src={assets.logo} alt="" className='logo' onClick={handleLogoClick} style={{ cursor: 'pointer' }} />
      <ul className='navbar-menu'>
        <li onClick={() => handleScroll("home")} className={menu === "home" ? "active" : ""}>Home</li>
        <li onClick={() => handleScroll("explore-menu")} className={menu === "explore-menu" ? "active" : ""}>Menu</li>
        <li onClick={() => handleScroll("app-download")} className={menu === "app-download" ? "active" : ""}>Mobile-App</li>
        <li onClick={() => handleScroll("footer")} className={menu === "footer" ? "active" : ""}>Contact us</li>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon} alt=""/>
        <div className='navbar-search-icon'>
          <img src={assets.basket_icon} alt="" />
          <div className='dot'></div>
        </div>
        <button className='navbar-button'>sign in</button>
      </div>
    </div>
  )
}

export default Navbar
