// import React from 'react'
import { useEffect, useState } from "react";
// import cards_data  from "../../assets/cards/Cards_data";
import './Cards.css'
import { Link } from "react-router-dom";

const Cards = ({title,category}) => {
  const [apiData,setapiData]=useState([]);
const url = `https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`;
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkODMyOThmNDdlYWRiNGI1MmQxZWNjZTExNjg1ZWVlYSIsIm5iZiI6MTc1MzQ1NDkxNy4wMjU5OTk4LCJzdWIiOiI2ODgzOTk0NWJlMGZhYmIwYjIzOGYxY2YiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.6-lBgLapQQNZxJZDH4qvcy_GHI2sMTGBTQPVrfdLB7s'
  }
};
useEffect(()=>{
  
fetch(url, options)
  .then(response => response.json())
  .then(response => setapiData(response.results))
  .catch(err => console.error(err));

},[])

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));
  return (
    <>
    <div className="alldivs">
    
    <h2>{title}</h2>
    <div className="allcards">
       {/* <h2>{title}</h2> */}
        {apiData.map((curr)=>{
            return(
              <>
               {/* <h2>{title}</h2> */}
            <Link to={`/player/${curr.id}`} className="cardsimg" >
                
            <img className="imgs" src={`https://image.tmdb.org/t/p/w500`+ curr.backdrop_path} alt=""/>
            <p className="cardsname">{curr.original_title}</p>
                
            </Link>
            </>
            )
        

        })}
        

    </div>
    </div>
    
      
    </>
  )
}

export default Cards;
