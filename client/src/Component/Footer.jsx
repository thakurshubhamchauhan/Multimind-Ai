import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
  return (
    <footer className='px-6 md:px-14 lg:px-24 xl:px-32 pt-8 w-full text-gray-600 mt-20'>
<div className='flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/29 pb-6'> 
<div className='md:max-w-96'>
  <img className='h-20' src={assets.logo} alt='logo' height={50} width={90} />
  <p className='mt-6 text-sm text-gray-950'>
    My name subham chauhan and POWER OF AI.<br />Transform your content creation with our suite of premium AI too Deffrent Tools. write Articles,gemerate images,and enhance your woekflow...
  </p>
</div>
<div className='flex-2 flex items-start md:justify-end gap-20'>
  <div>
    <h2 className='font-semibold mb-5 text-gray-900'>COMPANY</h2>
    <ul className='text-sm space-y-2.5 text-blue-900'>
      <li><a href='/'>Home</a></li>
      <li><a href=''>About US</a></li>
      <li><a href=''>Contact US</a></li>
      <li><a href=''>Privacy Policy</a></li>
    </ul>
  </div>
  <div>
    <h2 className='font-semibold text-gray-800'>Subscribe to aur NewSletter</h2>
    <div className='text-sm space-y-2'>
      <p>The latest News , Articles , and resources, sent to your indox weekly.</p>
      <div className='flex items-center gap-2 pt-4'>
      <input className='border border-gray-580/29 placeholder-gray-700 focus:ring-2 ring-indigo-600 outline-2 hover:bg-gray-700'></input>
      <button className='bg-pink-300 w-24 h-9 text-white rounded cursor-pointer hover:bg-green-800'>Subscribe </button>
      </div>
    </div>
  </div>
</div>
</div>
<p className='pt-4 text-center text-x5 md:text-sm pd-5'>
  Copyright 2025-26 @ AI Coding <sub className='text-red-600'>&emsp;&emsp;SHUBHAM CHAUHAN</sub>
</p>
    </footer> 
  )
}

export default Footer
