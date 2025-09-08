import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Navbar =()=>{
  const navigate=useNavigate()
  const {setIsLogged,userData,backendurl,setUserData}=useContext(AppContext)
  const Logouthandle = async() => {
       try{
        const {data}= await axios.post(backendurl + '/api/auth/logout',{
  withCredentials: true})
  if (data.success)
  toast(data.message)
  setUserData(false)

       }
       catch(err)
       {
     toast(err.message)
       }


  }

  const verify_email=async() => {
    try{
    const {data}=await axios.post(backendurl + '/api/auth/send-verify-Otp',{
  withCredentials: true})
  if(data.success)
    navigate('/Verify-email')
    }
    catch(err){
 toast(err.message)
    }
  }
  return (
    <div className='max-w-[1240px] mx-auto p-4 '>
    <div className=' flex justify-between items-center '>
        <img src={assets.logo}  alt='/' className='w-28 sm:w-32'/>
        
 {userData ?
      (<div className='rounded-full h-8 w-8 flex justify-center items-center  bg-pink-600 text-white  relative group'>
        {userData.name[0].toUpperCase()}
        <div className=' absolute hidden group-hover:block top-0 right-0 text-black rounded pt-10'> 
        <ul className='text-sm  p-2 bg-gray-100 whitespace-nowrap'>
          {console.log(userData)} 

          {!userData.isAccountVerified && (
          <li  onClick={verify_email} className=' py-1 px-2 hover:bg-gray-300  '>Verify Email</li>
              )
              }
          <li onClick={Logouthandle} className='py-1 px-2 hover:bg-gray-300'>Logout</li>
        </ul>
        </div>
      </div>
      )
      
      :(
       <div className=' flex justify-between items-center '>
        <button onClick={() =>navigate('/login')} className=' flex  items-center gap-2 border border-gray-500 rounded-full bg-gray-100 px-8 py-2.5 text-gray-800 hover:bg-gray-300 transition-all'>Login <img src={assets.arrow_icon} alt='/' /></button>
    </div>
      )
      }    </div>
    </div>
  )
}

export default Navbar