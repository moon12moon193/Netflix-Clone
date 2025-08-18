// import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import { logout } from '../../Firebase'
// import { logout } from '../../Firebase'

const Navbarpart = () => {
  return (
    <>
    <div className='mainnav'>
    <div className="navpart">
        <div className='Rightpart'>
            <div>
            <img className='logo' src={logo} alt=''/> 
            </div>
            <div className='ulpart'>
                <ul>
                    <li>Home</li>
                    <li>TV Shows</li>
                        <li>News & Updates</li>
                          <li>Movies</li>
                            <li>My List</li>
                              <li>Browse by Languages</li>
                </ul>
            </div>
            
        </div>
        <div className='Leftpart'>
            {/* <div className='allicons'> */}
            <img src={search_icon} alt=''/>
            <p>Children</p>
            <img src={bell_icon} alt=''/>
            {/* <div className='imgparadiv'> */}
            <img className='profileimg' src={profile_img} alt=''/>
              {/* <p className='para1'> Sign Up </p> */}
            
            {/* </div> */}
              <img src={caret_icon} alt=''/>
              <p className='para1' onClick={()=>logout()}> Log In </p>
              {/* </div> */}
        </div>
    </div>
    </div>
      
    </>
  )
}

export default Navbarpart;
