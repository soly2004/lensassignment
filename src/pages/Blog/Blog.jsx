import React from 'react'
import styles from './Blog.module.css'

import { NavLink } from 'react-router-dom'
import data from '../../data/data.json'
import { useState } from 'react'
import Card from '../../components/Card/Card'
import FilterationBtn from '../../components/filterationBtn/FilterationBtn'

export default function Blog() {
  const [filter,setFilter]=useState('all')
  const[searchTerm,setSearchTerm]=useState('')

  const filterData= data.posts.filter((post)=>{
    return(
    filter=='all' || post.category === filter 
    )
  }).filter((post)=>{
    return post.title.toLowerCase().includes(searchTerm.toLowerCase())
  })


  const categories=['all',...new Set(data.posts.map((post)=>{
    return post.category
    
  }))]
   console.log(categories)
  return (
    <div>
      <div className="pt-5">
         <div className={`first-part ${styles.bckg} py-5 position-relative`}>
                  <div className="d-flex justify-content-center flex-column  py-5">
                    <div
                      className={`rounded-pill border p-1 px-3 position-absolute  ${styles.blogs}`}
                    >
                       <span className={`${styles.orangeText} fw-medium `}> Our Blog <i className="fa-solid fa-newspaper mx-1"></i> </span>
                    </div>
                    <span className="fs-1 text-white fw-bold mt-5 mb-2 pt-5 text-center">
                      Explore{" "}
                      <span className={` ${styles.yellOrange} fs-1`}>Our articles </span>
                    
                    </span>
                    <p className="text-secondary text-center fw-medium fs-5">
                     Discover the lessons, insights, and best practices for modern development
                    </p>
                    
                   
                  </div>
         </div>
         <div className="second-part bg-black pt-4">
          <div className="d-flex justify-content-between align-items-center container">
          <FilterationBtn categories={categories} filter={filter} setFilter={setFilter} />
          <input type='text' placeholder='search' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} className=' w-25 form-control bg-secondary'>
          </input>
         </div>
           <div className='d-flex container'>
              
              
            <div className="d-flex flex-column container gap-3">
                 {filterData.map((data=>{
                  return(
                  <  div  key={data.id}> 
                   <Card data={data}/>
                 </div>
                  )
                 }))}


            </div>
             
            </div>
         </div>
      </div>
    </div>
  )
}
