import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'

export const AppContext=createContext()

export const  AppContextProvider= (props) =>{

    const backendurl=import.meta.env.VITE_BACKEND_URL
    const [isLogged,setIsLogged]=useState(false)
    const [userData,setUserData]=useState(false)

    const getUserData =async() => {
      try{
      const {data}=await axios.post(backendurl + '/api/User/data', {
  withCredentials: true})
        console.log("Response data:", data); // ← TRACE


if (data.success) {
  setUserData(data.userData);
   console.log("User data loaded:", data.userData); // Debug

} else {
  toast.error(data.message);
}
      }
      catch(err)
      {
      toast.error(err.message)
      }
    }

     const Is_Authenticated =async() => {
      try{
      const {data}=await axios.post(backendurl + '/api/auth/is-auth', {
  withCredentials: true})
        console.log("Response data:", data); // ← TRACE


if (data.success) 
setIsLogged(true)
getUserData()

      }
      catch(err)
      {
      toast.error(err.message)
      }
    }

    const value={
    backendurl,
    isLogged,setIsLogged,
    userData,setUserData,
    getUserData,Is_Authenticated
    }

    useEffect(() =>{
    Is_Authenticated()
    },[])
    return(
        <AppContext.Provider value={value}>
          {props.children}  
        </AppContext.Provider>
    )
}