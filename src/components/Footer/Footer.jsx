import React from 'react'
import styles from './Footer.module.css'
export default function Footer() {
  return (
    <div>
        <div className="footer bg-black py-5">
         <footer className=' container'>
         <div className='row row-cols-4'>
          <div className="col">
              <h4 className='text-white mb-3'>Stay Informed</h4>
              <p className='text-secondary'>
                Subscribe for the latest articles and updates.
              </p>
              <input type='e-mail' className='form-control rounded-3 bg-dark border border-secondary' placeholder='Enter your Email'></input>
           <button className={`px-5 py-3 text-white rounded-pill mt-3 w-100 ${styles.orange}`}>Subscribe</button>
          </div>
          <div className="col">
            <h4 className='text-white mb-3'>Categories</h4>
            <ul className='text-secondary list-unstyled'>
              <li>Lightninng</li>
              <li>Portrait</li>
              <li>Landscape</li>
              <li>Techniques</li>
            </ul>
          </div>
          <div className="col">
                 <h4 className='text-white mb-3'>Explore</h4>
            <ul className='text-secondary list-unstyled'>
              <li>Home</li>
              <li>Blog</li>
              <li>About Us</li>
              
            </ul>
          </div>
          <div className="col">
             <h4 className='text-white mb-3'>Lens</h4>
             <p className='text-secondary'>A blog that specializes in the art of photography, we share with you the secrets of professionals and practical tips to develop your skills.</p>
          </div>
         </div>
         <hr className='text-white'></hr>
           <div className='d-flex justify-content-between'>
            <p className='text-secondary'>Terms of Servive</p>
            <p className='text-secondary'>© 2026 lenses. Made with All Rights Reserved.</p>
           </div>
         </footer>
    </div>
    </div>
  )
}
