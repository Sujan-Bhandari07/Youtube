import React, { useState } from 'react'
import '../styles/Navbar.css'
import menu from '../assets/menu.png'
import logo from '../assets/logo.png'
import search from '../assets/search.png'
import { useNavigate } from 'react-router-dom'


import notification from '../assets/notification.png'
import upload from '../assets/upload.png'
import more from '../assets/more.png'
import jack from '../assets/jack.png'


const Navbar = () => {
  

  const navigate = useNavigate()
  return (
    <>
    <div className="nn">

    <div className="navbar">
      <div className="navleft">

        <img src={menu} alt="" />


        <img onClick={()=>{
          navigate("/")
        }} src={logo} alt="" />

      </div>
      <div className="navmiddle">
        <input  type="text" placeholder='search' />
        <img src={search} alt="" />
      </div>
      <div className="navright">
        <img src={upload} alt="" />
        <img src={more} alt="" />
        <img src={notification} alt="" />
        <img src={jack} alt="" />
      </div>
    </div>
      <hr />
    </div>
    </>
  )
}

export default Navbar