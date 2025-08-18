
import { initializeApp } from "firebase/app";
import { getAuth  } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc } from "firebase/firestore";
import { collection } from "firebase/firestore";
import { signInWithEmailAndPassword } from "firebase/auth";
import { signOut } from "firebase/auth";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyABTss4KzgpUnvgdCS99DeuUTyw58yzx-Y",
  authDomain: "netflix-clone-2c1ee.firebaseapp.com",
  projectId: "netflix-clone-2c1ee",
  storageBucket: "netflix-clone-2c1ee.firebasestorage.app",
  messagingSenderId: "339776682113",
  appId: "1:339776682113:web:e14910fff7193a5f9af580"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);
// const navigate=useNavigate();
const signup=async (name,email , password)=>{
  try{
  const res=  await createUserWithEmailAndPassword(auth,email, password);
  const user=res.user;
  await addDoc(collection(db,"user"),{
    uid:user.uid,
    name,
    authProvider:"local",
    email,
  });
  // navigate('/');
  
  }

  catch(error){
    console.log(error);
    alert(error);
    //  toast.error(`${error}`);
    // {toast.error}
    // (toast.error)

  }
}
const login=async(email,password)=>{
  try {
  await  signInWithEmailAndPassword(auth,email , password);
    
  } catch (error) {
    console.log(error);
    alert(error);
    //  toast.error(`${error}`);
    
  }
}
const logout=()=>{
  signOut(auth);
}
export {auth,db,signup,login,logout};