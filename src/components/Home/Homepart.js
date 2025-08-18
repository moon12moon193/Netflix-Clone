// import React from 'react'

import Navbarpart from "../../Common/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import Cards from "../../Common/Cards/Cards";
import Footer from "../../Common/Footer/Footer";
// import './Navbar.css'

const Homesection = () => {

  return (
    <div>
        <Navbarpart/>
        <div className="largedivs">
          <img className="mainimg" src={hero_banner} alt=""/>
          <div className="smalldivs">
            <img className="miniimg" src={hero_title} alt=""/>
            <p className="para2">Discovering his ties to a secret ancient order,a young man living in a  modern<br/> Istanbul embarks on a quest to save the city from an immortal energy.</p>
            <div className="btnsdiv">
              <div className="btnicon1">
        <img className="youtubeicon" src={play_icon} alt=""/>
               <button className="btn1">Play</button>
              </div>

               <div className="btnicon2">
            
              <img className="infoicon" src={info_icon} alt=""/>
                <button className="btn2">More info</button>
              </div>
            </div>
          
          </div>
        </div>
    
        <Cards title={"Playing Movies"} category={"now_playing"}/>
          <Cards title={"Blockbuster Movies"} category={"popular"}/>
            <Cards title={"Only on Netflix"} category={"top_rated"}/>
              <Cards title={"Upcoming"} category={"upcoming"}/>
               <Cards title={"Top Pics for You"} category={"now_playing"}/>
              <Footer/>
      
    </div>
  )
}

export default Homesection;
