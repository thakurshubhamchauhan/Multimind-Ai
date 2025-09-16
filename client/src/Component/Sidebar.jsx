import { Protect, useClerk, useUser } from '@clerk/clerk-react'
import { House, Icon, LogOut,Users } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

const navItems =[
  {to:'/ai' , label: 'Dashboard',Icon: House},
  {to:'/ai/community', label:'Community', Icon:Users},
]


const Sidebar = ({Sidebar,setSidebar})=> {
const {user} = useUser();
const {signOut, openUserProfile} = useClerk()


  return (
    <div className='w-60 bg-white border-r border-gray-300 flex flex-col justify-between items-center max-sm:absolute top-14 border-2'>
      <div className='my-7 w-full'>
      <img src={user.imageUrl} alt='user avater' className='w-14 rounded-full mx-auto'/>
      <h1 className='mt-1 text-center'>{user.fullName}</h1>
      <div className='px-6 mt-5 text-5m text-gray-700 font-medium'>
        
        {navItems.map(({to,label,Icon})=>(
          <NavLink key={to} to={to} end={to === '/ai'} onClick={()=> setSidebar(false)} className={({isActive})=> `px-4 py-2.5 flex items-center gap-3 rounded ${isActive ? `bg-gradient-to-r from-blue-300 border-t-yellow-100 text-white`:''}`}>
            {({ isActive })=>(
              <>
              <Icon className={`w-4 h-4 ${isActive ? 'text-white': ''}`}/>
              {label}
              </>
            )}

          </NavLink>
        ))
        }
      </div>
      </div>
      <div className='w-full border-gray-300 p-4 px-7 flex items-center justify-between'> 
        <div onClick={openUserProfile} className='flex gap-2 items-center cursor-pointer'> 
          <img src={user.imageUrl} className='w-8 rounded-full' alt='hello bhai'/>
          <div>
            <h1 className='text-sm font-medium'>{user.fullName}</h1>
            <p className='text-xs text-gray-600'>
              <Protect plan='premium' fallback="free">Premium</Protect>Plan
            </p>
          </div>
<LogOut onClick={signOut} className='w-4.5 text-gray-500 hover:text-pink-400 transition cursor-pointer'/>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
