import React from 'react'
import Navbar from '../Components/Navbar'
import Image from '../Components/Image'


const Home = () => {
  return (
    <div className='bg-[url("/bg_img.png")] bg-cover bg-center'>
       <Navbar />
       <Image />
     </div>
  )
}

export default Home