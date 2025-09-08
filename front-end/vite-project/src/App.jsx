import React from 'react'
import { Route,Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Verify_email from './Pages/Verify_email'
import Reset_Password from './Pages/Reset_Password'
import { ToastContainer } from 'react-toastify'


function App() {

  return (
   <div> 
    <ToastContainer/>
    <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/Verify-email' element={<Verify_email/>} />
            <Route path='/Reset-Password' element={<Reset_Password />} />

        </Routes>

   </div>
  )
}

export default App
