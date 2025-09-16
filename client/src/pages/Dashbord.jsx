import { Protect } from '@clerk/clerk-react'
import { Gem, Sparkle } from 'lucide-react'
import React, { useState } from 'react'


const Dashbord=()=> {
  const [creations,setCreations] = useState([])
  const [loading,setLoading] = useState(false)

  return (
    <div>
      <div className='h-full overflow-y-scroll p-6'></div>
{/* total creations card bro */}
<div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200'>
  <div className='text-slate-800'>
    <p className='text-sm'>Totale Creations</p>
    <h2 className='text-xl font-semibold'>{creations.length}</h2>
  </div>
  <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 text-amber-400 flex justify-center items-center'>
    <Sparkle className='w-5 text-white'/>
  </div>
</div>
{/* Active pian bhai */}
<div className='flex justify-center items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-300'>
  <div className='text-slate-800'>
    <p className='text-sm'>Active Plan</p>
    <h1 className='text-xl font-semibold'>
      <Protect plan='premium' fallback='Free'>Premium</Protect>
    </h1>
  </div>
  <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-pink-300 to-blue-600 text-white flex justify-center items-center'>
    <Gem className='W-5 text-white'/>
  </div>
</div>
    </div>
    
  )
}

export default Dashbord
