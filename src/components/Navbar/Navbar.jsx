import React from 'react'
import styles from './Navbar.module.css'
import { NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <div>
      <nav className='bg-black fixed-top p-2 d-flex justify-content-around '>
      <div className='nav-left d-flex align-items-center'>
    <button className={`rounded-pill py-3 px-4 fw-medium fs-6 border-dark border mx-2  ${styles.startR}`} >
       <NavLink to={'/blog'} className={ ` ${styles.start} `} >   Start Reading</NavLink></button>
      <div className='icon-search'><i className="fa-solid fa-magnifying-glass text-white"></i></div>
      </div>
      <div className={`nav-middle rounded-pill  border border-secondary d-flex  ${styles.pillColor}`}>
        <ul className=' d-flex justify-content-between align-content-center list-unstyled align-items-center mx-3 '>
       <li> <NavLink to={''} className={` ${styles.textColor}  fw-medium text-decoration-none mx-2 ${styles.list}`}>Home</NavLink> </li>
        <li> <NavLink to={'/blog'} className={`  ${styles.textColor} fw-medium text-decoration-none mx-2 ${styles.list}`}>Blog</NavLink> </li>
         <li> <NavLink to={'/AboutUs'} className={` ${styles.textColor} fw-medium text-decoration-none mx-2 ${styles.list}`}>About Us</NavLink> </li>
      </ul>

      </div>
      <div className='nav-right'>
      <div className="two-parts d-flex align-items-center">
         <div className="name d-flex flex-column">
          <h3 className='text-white'>Lens</h3>
          <p className={`${styles.name}`}> the world of photogrophy</p>
        </div>
        <div className=" mx-3 logo">
          <i className={`fa-solid fa-camera-retro ${styles.yellOrange}`}></i>
        </div>
       
      </div>
      </div>
      </nav>
    </div>
  )
}
