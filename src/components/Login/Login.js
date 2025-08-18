// import React from 'react'
import './Login.css';
import background_banner from '../../assets/background_banner.jpg'
import { useState } from 'react';
import { login, signup } from '../../Firebase';
import netflix_spinner from '../../assets/netflix_spinner.gif';

const Login = () => {
  const [logState,setlogState]=useState("Sign In");
  const [name,setname]=useState("");
  const [email,setemail]=useState("");
  const [password,setpassword]=useState("");
  const [loading,setloading]=useState(false);
  const loginOut=async (event)=>{
    event.preventDefault();
    setloading(true);
    if(logState==="Sign In"){
     await login(email,password);
    }else{
     await signup(name,email,password);

    }
    setloading(false);
  }
  return (
    <>
   {loading ?
    <> <div className='spinnerdiv'>
      <img src={netflix_spinner} alt=''/>

    </div>
    </> 
    :
    <>
    <div className='maindiv'>
      <img className='backgroundimg' src={background_banner} alt=''/>
      <div className='form-container'>
         <h2>{logState}</h2>
    <form>
      {logState==="Sign Up" ? <input type="text" placeholder="Your name" required value={name} onChange={(event)=>setname(event.target.value)} /> : <></>}
      {/* <input type="text" placeholder="Your name" required /> */}
      <input type="email" placeholder="Email" required value={email}  onChange={(event)=>setemail(event.target.value)}/>
      <input type="password" placeholder="Password" required value={password} onChange={(event)=>setpassword(event.target.value)}/>
      <button type="submit" onClick={loginOut} >{logState}</button>
      <div class="options">
        <label>
          <input type="checkbox" />
          <span>Remember Me</span>
        </label>
        <a href="">Need Help?</a>
      </div>
      <div className='parasdiv'>
        {logState==="Sign In" ?  <p>New to Netflix? <span className='span1' onClick={()=>setlogState("Sign Up")}>Sign Up Now</span></p>:
         <p>Already have  account? <span className='span2'  onClick={()=>setlogState("Sign In")}>Sign In Now</span></p> }
        
     
         
      </div>
    </form>

      </div>
    </div>
    </>
}

      
    </>
  )
}

export default Login;
