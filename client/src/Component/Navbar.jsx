import React from 'react'
// import {assetss } from '/assetss'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { assets } from '../assets/assets'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

function Navbar() {
  const navigate = useNavigate()
  const {user} = useUser()
  const {openSignIn} = useClerk()
  return (
    <div className='fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-3.5 px-4 sm:px-20 xl:px-40'>
      <img src={assets.logo} alt='logo' className='w-50 sm:49 ' onClick={(assets)=> navigate('/')}/>
<div className='flex itrms-center gap-4'>

      <button onClick={() => navigate('/ai')} className='flex items-center gap-2.5 rounded-2xl text-sm cursor-pointer bg-green-500 text-blue-100 py-2.5 px-4 '>DASHBOAD </button>

      {
        user ? <UserButton/>
        :(

          <button onClick={openSignIn} className='flex items-center gap-2.5 rounded-2xl text-sm cursor-pointer bg-amber-500 text-white px-4 py-2'>GET STARTED <ArrowRight className='w-5 h-5'/></button>
        ) 
      }
     </div>
    </div>
  )
}

export default Navbar
