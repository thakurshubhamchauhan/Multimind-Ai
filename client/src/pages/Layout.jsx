import React, { useState } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu,User,X } from 'lucide-react'
import Sidebar from '../Component/Sidebar'
import { SignIn, useUser } from '@clerk/clerk-react'




function Layout() {
  const navigate = useNavigate()
  const [Sidebar,setSidebar] = useState(false)
  const {user} = useUser()
  return User ? (
    <div className='flex flex-col items-start justify-start h-screen'>
      <nav className='w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-400'>
        <img className='cursor-pointer w-29 sm:w-44' src={assets.logo}alt=''onClick={()=>
           Navigate('/')}/>
        {
          Sidebar                      ? <X onClick={()=> setSidebar(false)}className='w-6 h-6 text-gray-600 sm:hidden'/>
          : <Menu onClick={()=> setSidebar(true)} className='w-9 h-9 text-gray-700 sm:hidden'/>
        }
      </nav>
      <div className='flex-1 w-full flex h-20'>
          <Sidebar Sidebar={Sidebar} setSidebar={setSidebar}/>
          <div className='flex-1 bg-lime-50'>
            <Outlet />

          </div>

      </div>
      
    </div>
  )
  :(
    <div>
      <SignIn/>
    </div>
  )
  
}

export default Layout
