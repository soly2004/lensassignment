import React from 'react'
import styles from'./AboutUs.module.css'
export default function AboutUs() {
  return (
    <div>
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
                    Our mission is{" "}
                    <span className={` ${styles.orangeText} fs-1`}>to inform and inspire </span>
                   
                  </span>
                  <p className="text-secondary text-center fw-medium fs-5">
                    A blog that specializes in the art of photography, we share with you the secrets of <br></br> professionals 
                    and practical tips to develop your skills. We are passionate about sharing <br></br> knowledge 
                    and helping photographers grow their skills through high-quality content.
                  </p>
                  
                  <div className="d-flex justify-content-center mt-5">
                      <div className={`card d-flex flex-column rounded-4 px-5 py-2 mx-2 align-items-center  ${styles.bColor}`}>
                       <i className={`fa-regular fa-folder-closed fs-3 my-1 ${styles.orangeText}`}></i>
                       <h3 className={`${styles.yellOrange}`}>+15</h3>
                       <p className="text-secondary">Classification</p>
                      </div>
                       <div className={`card d-flex flex-column rounded-4 px-5 py-2 mx-2 align-items-center  ${styles.bColor}`}>
                       <i className={`fa-solid fa-users fs-3 my-1 ${styles.orangeText}`}></i>
                       <h3 className={`${styles.yellOrange}`}>+2M</h3>
                       <p className="text-secondary"> monthly reader</p>
                      </div>
                       <div className={`card d-flex flex-column rounded-4 px-5 py-2 mx-2 align-items-center  ${styles.bColor}`}>
                       <i className={`fa-regular fa-newspaper fs-3 my-1 ${styles.orangeText}`}></i>
                       <h3 className={`${styles.yellOrange}`}>+500</h3>
                       <p className="text-secondary"> published Article</p>
                      </div>
                       <div className={`card d-flex flex-column  rounded-4 px-5 py-2 mx-2 align-items-center  ${styles.bColor}`}>
                       <i className={`fa-solid fa-pen-nib fs-3 my-1 ${styles.orangeText}`}></i>
                       <h3 className={`${styles.yellOrange}`}>+50</h3>
                       <p className="text-secondary"> expert writer</p>
                      </div>
                  </div>
                </div>
              </div>
              <div className={`second-part  position-relative py-5   ${styles.trColor}`}>
                   
                  <h1 className="fw-bold text-white text-center py-3 pt-5">Our Values</h1>
                  <p className="text-secondary text-center mb-5">The principles that guide everything we create</p>
                 <div className="container">
                  <div className="row col row-cols-1 row-cols-md-4 row-cols-lg-5 gap-2 d-flex justify-content-center py-5">
                    <div className={`card py-2 px-3 rounded-4 mx-2 d-flex flex-column align-items-center ${styles.card} ${styles.bColor}`} >
                       <i class={` ${styles.transOrange}  fa-solid fa-arrow-rotate-left px-4 py-3 d-flex justify-content-center rounded-3  my-3`}></i>
                      <h4 className="text-white fw-bold text-left">always up to date</h4>
                      <p className="text-secondary text-left">Latest Trends and Best Practices</p>
                    </div>
                     <div className={` py-2 px-3 card rounded-4 mx-2  d-flex flex-column align-items-center  ${styles.card} ${styles.bColor}`} >
                       <i class={` ${styles.transOrange} fa-solid fa-handshake px-4 py-3 d-flex justify-content-center rounded-3 my-3`}></i>
                      <h4 className="text-white fw-bold text-left">Community</h4>
                      <p className="text-secondary text-left">Learn with thousands of photographers</p>
                    </div>
                     <div className={`card rounded-4 py-2 px-3 mx-2   d-flex flex-column align-items-center    ${styles.card} ${styles.bColor}`} >
                       <i class={` ${styles.transOrange} fa-solid fa-cloud-bolt px-4 py-3 d-flex justify-content-center rounded-3  my-3`}></i>
                      <h4 className="text-white fw-bold text-left">Practucal focus</h4>
                      <p className="text-secondary text-left">Real-life examples you can apply today</p>
                    </div>
                     <div className={`card rounded-4  py-2 px-3 mx-2   d-flex flex-column align-items-center    ${styles.card} ${styles.bColor}`} >
                       <i class={` ${styles.transOrange}  py-3 px-2 fa-solid fa-bullseye px-4 py-3 d-flex justify-content-center rounded-3 my-3`}></i>
                      <h4 className="text-white fw-bold text-left">Quality first</h4>
                      <p className="text-secondary text-left">Thoughtful and expertly written content</p>
                    </div>
                     
                  </div>
                  </div>
              </div>
              
                
                  
                  
              
            </div>
          </div>
    </div>
  )
}
