import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'
// Dans votre main.jsx ou index.js
import axios from 'axios';

// Configurer axios pour envoyer les credentials par défaut
axios.defaults.withCredentials = true;

import { toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
  
export const Login = () => {

  const navigate=useNavigate()

  const {backendurl,setIsLogged,getUserData}=useContext(AppContext)
  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler= async (e) =>
  {
    try{
      e.preventDefault();
      if (state== 'Sign Up'){
      const {data} = await axios.post(backendurl + '/api/auth/register',{name,email,password});
      if(data.success)
      {
       setIsLogged(true)
       getUserData()
       navigate('/')
      }

      
      else
        toast(data.message)
    }
      
        else
      {
        const {data} =await axios.post(backendurl+'/api/auth/login',{email,password});
        if (data.success)
        {
          setIsLogged(true)
          getUserData()

          navigate('/') 
        }
        else toast(data.message)
      };
    }
    catch(err)
    {
      toast(err.message)

    }
  }


  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-200 to-purple-400'>
      {/*Logo */}
      <div className='max-w-[1240px] mx-auto p-4'>
        <img src={assets.logo} alt='/' className='w-28 sm:w-32 ' />
      </div>
      {/* Carte    */}
      <div className="flex flex-col items-center bg-slate-900 shadow p-10 text-indigo-300 rounded-md mx-auto  my-10 max-w-md sm:max-w-lg lg:max-w-xl lg:p-20">
        <h2 className='mb-3 font-bold text-indigo-100 text-2xl'>
          {state === 'Sign Up' ? 'Create account' : 'Login'}
        </h2>
        <h2 className='mb-3 text-indigo-300'>
          {state === 'Sign Up' ? 'Create your Account' : 'Login to your account!'}
        </h2>

        <form onSubmit={onSubmitHandler} className='w-full'>
          {/* Full Name */}

          {state == 'Sign Up' && (
            <div className='flex items-center rounded-full bg-[#333A5C] gap-5 px-6 py-2 my-3'>
            <img src={assets.person_icon} alt='/' />
            <input
             onChange={e => setName(e.target.value)} 
             value={name}
             className='bg-transparent outline-none text-white flex-1' type='text' placeholder='Full Name' required />
          </div>
        )}
          {/* Email */}
          <div className='flex items-center rounded-full bg-[#333A5C] gap-5 px-6 py-2 my-3'>
            <img src={assets.mail_icon} alt='/' />
            <input 
            onChange={e => setEmail(e.target.value)}
            value={email} 
            className='bg-transparent outline-none text-white flex-1' type='text' placeholder='Email' required />
          </div>

          {/* Password */}
          <div className='flex items-center rounded-full bg-[#333A5C] gap-5 px-6 py-2 my-3'>
            <img src={assets.lock_icon} alt='/' />
            <input 
            onChange={e => setPassword(e.target.value)} 
            value={password}
            className='bg-transparent outline-none text-white flex-1' type='password' placeholder='Password' required />
          </div>

          {/*  Forget Password*/}
          <h2 onClick={()=> navigate('/Reset-Password')}
           className='text-indigo-300 mt-4 mb-2 mx-3 cursor-pointer'>Forgot Password?</h2>
          {/* Sign Up*/}
          <button className=' block mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-indigo-900 px-20 py-2.5 hover:to-blue-300 '>{state}</button>
        </form>
        {/*Links */}
        {state == 'Sign Up' ? (<p onClick={() => setState('login')} className='text-center text-gray-400 pt-5 '>Already have an account ? {' '}
          <span className='text-blue-400 cursor-pointer underline'>Login here</span>
        </p>) : (<p onClick={() => setState('Sign Up')} className='text-center text-gray-400 pt-5'>D'ont have an account  ? {' '}
          <span className='text-blue-400 cursor-pointer underline'>Sign Up</span>
        </p>)}

      </div>
    </div>
  )
}
export default Login
