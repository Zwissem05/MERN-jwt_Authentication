import React, { useContext, useState, useRef } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { AppContext } from '../Context/AppContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Verify_email = () => {
  const { backendurl, setUserData,getUserData } = useContext(AppContext)
  const inputRefs = React.useRef([])
  const navigate = useNavigate()

  const handleinput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus()
    }
  }
  const handleKeyDown = (e, index) => {
    if (e.key == 'Backspace' && e.target.value == '' && index > 0)
      inputRefs.current[index - 1].focus()

  }
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('')
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    })
  }

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault()
      console.log('Début de la soumission'); // Log de débogage
      console.log('URL:', backendurl + '/api/auth/verify-account'); // Log de débogage

      const otpArray = inputRefs.current.map(e => e.value)
      const otp = otpArray.join('')
      console.log('OTP:', otp); // Log de débogage

      const { data } = await axios.post(backendurl + '/api/auth/verify-account', { user_Otp: otp })
      console.log('Réponse reçue:', data); // Log de débogage


      if (data.success) {
        toast.success(data.message);
        getUserData()
        navigate('/')
      }
    }
    catch (err) {
      toast(err.message)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br  from-blue-200 to-purple-400'>
      <div className='max-w-[1240px] mx-auto p-4'>
        <img src={assets.logo} alt='/' className='w-28 sm:w-32 ' />
      </div>
      <form onSubmit={onSubmitHandler}
        className='bg-slate-900 flex flex-col items-center  text-white mx-auto max-w-md sm:max-w-lg md:max-w-xl lg:max-w-xl my-24 rounded-md py-20 px-8'>
        <h1 className='text-center py-2 '> Email Verify Otp</h1>
        <h2 className='text-purple-300 py-5'>Enter the Otp of 6 digit to verify tour Email</h2>
        <div className='flex  gap-2 mb-5'>
          {Array(6).fill(0).map((_, index) => (
            <input type='text' maxLength={1} key={index} required
              className='w-12 h-12 bg-[#333A5C] rounded-md text-center '
              onPaste={handlePaste}

              ref={e => inputRefs.current[index] = e}
              onInput={(e) => handleinput(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}

        </div>
        <button type='submit' className=' mt-3 bg-gradient-to-br from-indigo-500 to-indigo-900 rounded-full w-[150px] py-2 hover:to-white transition duration-300 
                    '>Suivant</button>
      </form>

    </div>

  )
}

export default Verify_email