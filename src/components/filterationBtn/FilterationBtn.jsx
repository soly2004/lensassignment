import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Filteration.module.css'

export default function FilterationBtn( {filter,categories,setFilter}) {
  return (
    <div>
       <div className='d-flex gap-3 container my-5'>
             {categories.map((category)=>{
                return(
                   <button className={` ${styles.categ} px-2 py-2 rounded-3   fw-medium ${filter == category?'active':''}`} onClick={()=>{
                    setFilter(category) }} > {category} </button>
                )
             })} 
           
          </div>
    </div>
  )
}









{/* <div className="list ">
             <ul className='list list-unstyled d-flex justify-content-between py-3'>
              <li><NavLink to={'/blog/equipment'}>  <button className='rounded-3 bg-dark text-secondary  px-2 py-1 mx-1'>Equipment</button>  </NavLink>  </li>
              <li><NavLink to={'/blog/techniques'}><button className='rounded-3 bg-dark text-secondary mx-1  px-2 py-1'>Techniques</button> </NavLink>   </li>
              <li><NavLink to={'/blog/landscape'}> <button className='rounded-3 bg-dark text-secondary mx-1 px-2 py-1'>Landscape</button>  </NavLink> </li>
              <li><NavLink to={'/blog/portrait'}> <button className='rounded-3 bg-dark text-secondary mx-1 px-2 py-1'>Portrait</button> </NavLink>  </li>
              <li><NavLink to={'/blog/lightning'}><button className='rounded-3 bg-dark text-secondary mx-1 px-2 py-1'>Lightning</button>  </NavLink>  </li>
              <li><NavLink to={'/blog/all'}>  <button className='rounded-3 bg-dark text-secondary  px-3 mx-1 py-1 '>AllArticles</button> </NavLink> </li>
             </ul>
             
            </div>
            <div className='search my-2'>
              <input type='search' placeholder='search' className='form-control bg-secondary '></input>
            </div> */}