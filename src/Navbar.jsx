import React from 'react'
import image from './assets/logo-GdqARQRt.png'
import './Navbar.css'
import {  NavLink} from "react-router";
export default function Navbar() {
  return (
  <>
  <section className='navbar'>
        <div className="part3">
           <div className="p2-part3">
                    <img src={image} alt="lens" />
                    </div>
               <div className="p1-part3">  
                <h1>عدسة</h1>
                <p>عالم التصوير الفوتوغرافي</p>
               </div> 
        </div>
      <div className="part2 rounded-pill">
<NavLink to="/">الرئيسية</NavLink>
    <NavLink to="/blog">المدونة</NavLink>
 <NavLink to="/about">من نحن</NavLink>
</div>
 <div className="part1">
      <div className="icon_search">
                <i className="fa-solid fa-magnifying-glass"></i>
           </div>
           <button className='rounded-pill border-0'>ابدا القراءة</button>
          
        </div>
       
  </section>
  </>
  )
}
