// import React from 'react'
import facebook_icon from '../../assets/facebook_icon.png';
import twitter_icon from '../../assets/twitter_icon.png';
import instagram_icon from '../../assets/instagram_icon.png';
import youtube_icon from '../../assets/youtube_icon.png';
import './Footer.css';


const Footer = () => {
  return (
    <>
    <div className='mainfooter'>
        <div className='imgdiv'>
            <div><img className='imgtag' src={facebook_icon} alt=""/></div>
            
            <div> <img className='imgtag'  src={twitter_icon} alt=""/></div>
            <div> <img className='imgtag'  src={instagram_icon} alt=""/></div>
            <div>  <img className='imgtag' src={youtube_icon} alt=""/></div>
               
        </div>
        <div className='allparadivs'>
            <div className='paradivs'>
                <ul>
                    <li>Audio Description</li>
                      <li>Investor Relations</li>
                        <li>Legal Notices</li>
                        
                </ul>
            </div>
             <div className='paradivs paradivs1'>
                <ul>
                    <li>Help Centers</li>
                      <li>Jobs</li>
                        <li>Cookie Preferences</li>
                         
                </ul>
            </div>
             <div className='paradivs paradivs1'>
                <ul>
                    <li>Gift Cards</li>
                      <li>Terms of Use</li>
                        <li>Corporate Information</li>
                      
                </ul>
            </div>
             <div className='paradivs'>
                <ul>
                    <li>Media Center</li>
                      <li>Privacy</li>
                        <li>Contact US</li>
                         
                </ul>
            </div>
        </div>
        <div className='footerpara'>
            <p>@ 1997-2025 Netflix, Inc.</p>
        </div>
    </div>
      
    </>
  )
}

export default Footer;
