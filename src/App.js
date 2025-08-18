
// import './App.css';

import Homesection from "./components/Home/Homepart";
import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Login/Login";
import Player from "./components/Player/Player";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./Firebase";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";

function App() {
  const navigate=useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth, async (user)=>{
      if(user){
        console.log("Logged In")
        navigate('/');

      }
      else{
        console.log("Logged Out");
        navigate('/login');
      }

    })

  },[]);
  return (
   <>
   <ToastContainer/>
   <Routes>
    <Route path="/" element={<Homesection/>}/>
    <Route path="/login" element={<Login/>}/>
     <Route path="/player/:id" element={<Player/>}/>
   </Routes>
   {/* <Homesection/>
   <Login/>
   <Player/> */}
   </>
  );
}

export default App;
