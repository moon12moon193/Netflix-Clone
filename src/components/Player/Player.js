// import React from 'react'
import { useEffect, useState } from 'react';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import './Player.css'
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const {id}=useParams();
  const navigator=useNavigate();
  const [apiData,setapiData]=useState({
    name:"",
    published_at:"",
    key:"",
    type:"",
  })
  const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkODMyOThmNDdlYWRiNGI1MmQxZWNjZTExNjg1ZWVlYSIsIm5iZiI6MTc1MzQ1NDkxNy4wMjU5OTk4LCJzdWIiOiI2ODgzOTk0NWJlMGZhYmIwYjIzOGYxY2YiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.6-lBgLapQQNZxJZDH4qvcy_GHI2sMTGBTQPVrfdLB7s'
  }
};
useEffect(()=>{
  
fetch(url, options)
  .then(res => res.json())
  .then(json => setapiData(json.results[0]))
  .catch(err => console.error(err));

})


  return (
    <>
    <div className='playerdiv'>
    <div className='maindiv'>
        <img className='imgdiv' src={back_arrow_icon} onClick={()=>{navigator(-2)}}/>
        <iframe className='mainimg' frameborder='0' height='90%' width='100%' title='Trailer' allowFullScreen  src={`https://www.youtube.com/embed/${apiData.key}`}></iframe>
       
    </div>
     <div className='paradivs'>
            <p>{apiData.published_at.slice(0,10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
        </div>
        </div>
      
    </>
  )
}

export default Player;
