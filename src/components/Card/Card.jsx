import React from 'react'
import styles from './Card.module.css'
export default function Card({data}) {
    
  return (
    <div>
      
                    <div className={` p-3 ${styles.grey} d-flex flex-row rounded-4 position-relative border `}>
                       <div
                    className={`rounded-pill border  px-3 position-absolute ${styles.category}`}  >
                   { data.category}
                  </div>
                  <span className={`${styles.time} text-secondary position-absolute`}>{data.readTime}</span>
                      <div className="text-side w-50 d-flex flex-column justify-content-around container">
                      <h2 className="text-white mt-5"> {data.slug}</h2>
                      <p className="text-secondary mb-3">{data.excerpt}</p>
                      <div className="d-flex mt- justify-content-between mt-5">
                        <span className={`${styles.orangeText} mt-5`}> <i className="fa-solid fa-arrow-left mx-2"></i>Read the Article</span>
                        <div className="pfp">
                          <div className="text-white  d-flex flex-column mt-5 justify-content-center">
                            <span className="text-white fw-medium">{data.author.name}</span>
                            <p className="text-white fw-bold">{data.date}</p>
                          </div>
                        
                        </div>
                      </div>
                      </div>
                     <div className="photo-side w-50 h-50"> 
                        <div className={`img-container ${styles.width}`}>
                           <img src={data.image} alt={data.title} className="img-fluid rounded-4 h-100 w-100 object-fit-cover" />
                           </div>
                      </div>
                    </div>
                  </div>
    
  )
}
