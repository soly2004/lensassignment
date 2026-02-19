import React from "react";
import styles from "./Home.module.css";
import { NavLink } from "react-router-dom";
import data from '../../data/data.json'
import imagee from '/sunset.jpg'
import secImg from '/portrait.jpg'

export default function Home() {
  return (
    <div>
      <div className=" pt-5">
        <div className={`first-part ${styles.bckg} py-5 position-relative`}>
          <div className="d-flex justify-content-center flex-column  py-5">
            <div
              className={`rounded-pill border p-1 px-4 position-absolute ${styles.welcome}`}
            >
              Welcome to Lens
            </div>
            <span className="fs-1 text-white fw-bold mt-5 mb-2 pt-5 text-center">
              Discover{" "}
              <span className={` ${styles.orangeText} fs-1`}>The Art </span>
              <br></br>Of Photogrophy{" "}
            </span>
            <p className="text-secondary text-center fw-medium fs-5">
              Immerse yourself in the secrets of the pros and practical tips to
              <br></br>develop your photography skills. Explore articles
            </p>
            <div className="d-flex justify-content-center mt-5">
              <button className="rounded-pill border border-white px-4 py-3 mx-2 bg-transparent text-white">
                Learn More <i className="fa-regular fa-circle-question"></i>
              </button>
              <button
                className={`rounded-pill  px-4 py-3 text-white ${styles.orange} `}> <NavLink to={'/blog'} className={`${styles.start}`}>
                <i class="fa-solid fa-arrow-left mx-1"></i>Explore Articles{" "}
              </NavLink> </button>
            </div>
            <div className="d-flex justify-content-center mt-5">
                <div className={`card d-flex flex-column  rounded-4 px-5 py-2 mx-2 align-items-center ${styles.bColor}`}>
                 <i className={`fa-regular fa-folder-closed fs-3 my-1 ${styles.orangeText}`}></i>
                 <h3 className={`${styles.yellOrange}`}>4</h3>
                 <p className="text-secondary">Categories</p>
                </div>
                 <div className={`card d-flex flex-column  rounded-4 px-5 py-2 mx-2 align-items-center ${styles.bColor}`}>
                 <i className={`fa-solid fa-users fs-3 my-1 ${styles.orangeText}`}></i>
                 <h3 className={`${styles.yellOrange}`}>+10K</h3>
                 <p className="text-secondary">reader</p>
                </div>
                 <div className={`card d-flex flex-column  rounded-4 px-5 py-2 mx-2 align-items-center ${styles.bColor}`}>
                 <i className={`fa-regular fa-newspaper fs-3 my-1 ${styles.orangeText}`}></i>
                 <h3 className={`${styles.yellOrange}`}>+50</h3>
                 <p className="text-secondary">Article</p>
                </div>
                 <div className={`card d-flex flex-column  rounded-4 px-5 py-2 mx-2 align-items-center ${styles.bColor}`}>
                 <i className={`fa-solid fa-pen-nib fs-3 my-1 ${styles.orangeText}`}></i>
                 <h3 className={`${styles.yellOrange}`}>6</h3>
                 <p className="text-secondary">writer</p>
                </div>
            </div>
          </div>
        </div>
        <div className="second-part bg-black position-relative py-5">
             <div
              className={`rounded-pill border p-1 px-4 position-absolute ${styles.featured}`}  >
              Featured
            </div>
            <h1 className="fw-bold text-white text-center py-3 pt-5">Selected Articles</h1>
            <p className="text-secondary text-center">Curated content to start your learning journey</p>
            <button className={`rounded-3 text-white position-absolute p-2 ${styles.view} ${styles.orange}`}> <NavLink to= {'/blog'}  className={`${styles.start}`}> <i class="fa-solid fa-angle-left"></i>View All </NavLink></button>
           
          
            <div className="d-flex flex-column container gap-3">
                <div className={` p-3 ${styles.grey} d-flex flex-row rounded-4 position-relative  border `}>
                                       <div
                                    className={`rounded-pill border  px-3 position-absolute ${styles.category}`}  >
                                   Lighting
                                  </div>
                                  <span className={`${styles.time} text-secondary position-absolute`}>8 min read</span>
                                      <div className="text-side w-50 container d-flex flex-column justify-content-around">
                                      <h2 className="text-white mt-5"> mastering-golden-hour-photography</h2>
                                      <p className="text-secondary mb-3">Learn how to capture stunning photos during the golden hour with professional tips on lighting and composition.</p>
                                      <div className="d-flex mt- justify-content-between mt-5">
                                        <span className={`${styles.orangeText} mt-5`}> <i className="fa-solid fa-arrow-left mx-2"></i>Read the Article</span>
                                        <div className="pfp">
                                          <div className="text d-flex flex-column mt-5">
                                            <span className="text-white fw-medium">Salem Ahmed</span>
                                               <p className="text-white fw-bold">2026-01-15</p>
                                          </div>
                                        
                                        </div>
                                      </div>
                                      </div>
                                     <div className="photo-side w-50 h-50"> 
                                       <div className={`img-container ${styles.width}`}>
                                           <img src={imagee} alt={data.title} className="img-fluid rounded-4 h-100 w-100 object-fit-cover" />
                                      </div>
                                      </div>
                                    </div>
                                    <div className={` p-3 ${styles.grey} d-flex flex-row rounded-4 position-relative  border `}>
                                                           <div
                                                        className={`rounded-pill border  px-3 position-absolute ${styles.category}`}  >
                                                      Portrait
                                                      </div>
                                                      <span className={`${styles.time} text-secondary position-absolute`}>6 min read</span>
                                                          <div className="text-side w-50 container  d-flex flex-column justify-content-around">
                                                          <h2 className="text-white mt-5">portrait-photography-secrets</h2>
                                                          <p className="text-secondary mb-3">Discover professional techniques for capturing expressive portraits that reveal the subject's true character.</p>
                                                          <div className="d-flex mt- justify-content-between mt-5">
                                                            <span className={`${styles.orangeText} mt-5`}> <i className="fa-solid fa-arrow-left mx-2"></i>Read the Article</span>
                                                            <div className="pfp">
                                                              <div className="text d-flex flex-column mt-5">
                                                                <span className="text-white fw-medium">Mohamed Ali</span>
                                                                <p className="text-white fw-bold">2026-01-12</p>
                                                              </div>
                                                            
                                                            </div>
                                                          </div>
                                                          </div>
                                                         <div className="photo-side w-50 h-50"> 
                                                           <div className={`img-container ${styles.width}`}>
                                                               <img src={secImg} alt={data.title} className="img-fluid rounded-4 h-100 w-100 object-fit-cover" />
                                                          </div>
                                                          </div>
                                                        </div>


            </div>
        </div>
        <div className="third-part position-relative bg-dark pt-5">
           <div
              className={`rounded-pill border p-1 px-4 position-absolute ${styles.cat}`}  >
              Categories
            </div>
            <h1 className="text-white pt-5 text-center">Explore By Topic</h1>
            <p className="text-secondary pt-3 text-center">Find content tailored to your interests</p>
            <div className="container">
            <div className="row col row-cols-1 row-cols-md-4 row-cols-lg-5 gap-2 d-flex justify-content-center py-5">
              <div className={`card py-2 px-3 rounded-4 mx-2 ${styles.card}`} >
                 <i class={` ${styles.transOrange} fa-solid fa-chart-bar px-4 py-3 d-flex justify-content-center rounded-3  my-3`}></i>
                <h4 className="text-white fw-bold text-left">Techniques</h4>
                <p className="text-secondary text-left">5 articles</p>
              </div>
               <div className={` py-2 px-3 card rounded-4 mx-2 ${styles.card}`} >
                 <i class={` ${styles.transOrange} fa-solid fa-image px-4 py-3 d-flex justify-content-center rounded-3 my-3`}></i>
                <h4 className="text-white fw-bold text-left">Landscapes</h4>
                <p className="text-secondary text-left">2 articles</p>
              </div>
               <div className={`card rounded-4 py-2 px-3 mx-2 ${styles.card}`} >
                 <i class={` ${styles.transOrange} fa-solid fa-user px-4 py-3 d-flex justify-content-center rounded-3  my-3`}></i>
                <h4 className="text-white fw-bold text-left">Portraits</h4>
                <p className="text-secondary text-left">3 articles</p>
              </div>
               <div className={`card rounded-4  py-2 px-3 mx-2 ${styles.card}`} >
                 <i class={` ${styles.transOrange}  py-3 px-2 fa-solid fa-sun px-4 py-3 d-flex justify-content-center rounded-3 my-3`}></i>
                <h4 className="text-white fw-bold text-left">Lightning</h4>
                <p className="text-secondary text-left">3 articles</p>
              </div>
               <div className={`card py-2 px-3 rounded-4 mx-2 ${styles.card}`} >
                 <i class={` ${styles.transOrange} fa-solid fa-chart-bar px-4 py-3 d-flex justify-content-center rounded-3  my-3`}></i>
                <h4 className="text-white fw-bold text-left">Equipment</h4>
                <p className="text-secondary text-left">3 articles</p>
              </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  );
}
