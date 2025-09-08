import React, { createContext, useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../Context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'


const Image = () => {
    const {userData}=useContext(AppContext)
  
  

  return (
        <div className='max-w-[1240px] mx-auto my-20'>
        <div className='flex flex-col justify-center items-center'>
        <img src={assets.header_img} alt='/' className='w-40 sm:w-100 mx-auto sm:pb-5 rounded-full ' /> 
        <div className='flex items-center '> 
        
          <h2 className='font-outfit text-md sm:text-3xl '>Hey <span className='text-pink-400'>{userData ? userData.name : 'Developper' } </span> !</h2>
        <img src={assets.hand_wave} alt='/'  className='w-5 sm:w-10 '/>
        </div> 
        <h1 className='font-outfit text-xl font-bold sm:text-5xl sm:mb-3 '> Welcome to our app</h1>
        <p className='text-sm max-w-xs text-center sm:max-w-md sm:text-lg'>Let's start with a quick tour and will have you up and running in no time!</p>
        <button className='border border-gray-500 rounded-full bg-gray-100 hover:bg-gray-200 transition-all px-4 py-2.5 m-4'>Get Started</button>
         </div>
         </div>
  )
}

export default Image