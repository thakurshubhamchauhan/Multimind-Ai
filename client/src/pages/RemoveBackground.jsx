import React from 'react'
import { useNavigate} from 'react-router-dom'
import { assets } from '../assets/assets'
import { Eraser, Hash, Sparkles } from 'lucide-react'
import { useState } from 'react'

function RemoveBackground() {
  const [input, setInput]= useState('')
  const navigate = useNavigate()
  const [loading,setLoading] = useState(false)
  const [content,setContent] = useState('')

  const onSubmitHandler = async (e)=>{
    e.preventDefault();
  }
  return (
    <div className='h-full p-6 flex flex-wrap items-start gap-4 text-slate-900'>
      <nav className='w-full px-8 min-h-15 flex items-center justify-between border-b border-gray-200'>
      <img className='cursor-pointer w-32 sm:w-44' src={assets.logo} alt='' onClick={()=>navigate('/')}/>
      </nav>
      <div>
        {/* left coloum bhai */}
        <form onSubmit={onSubmitHandler} className='w-full max-w-lg bg-white rounded-lg border-gray-300'>
          <div className='flex items-center gap-3'>
            <Sparkles className='min-w-9 text-blue-600'/>
          <h1 className='text-xl font-semibold'>Background Removal</h1>
          
          </div>
          <p className='mt-6 text-sm font-medium '>Upload image</p>
          <input onChange={(e)=>setInput(e.target.files[0])} type='file' accept='image/*' className='w-full p-2 px-4 mt-3 outline-none text-sm rounded-md border border-gray-400 hover:bg-pink-200 hover:text-green-600' placeholder='The Future of Artificial Intelligence is...' required/>
          
        
          <p className='mt-4 text-sm font-medium '>Supports jpg,png and etc Image Formats</p>
          {/* <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/12'> */}
          {blogCategories.map((item)=>(
            <span onClick={()=> setSelectedCategory(item)}className={ `text-xs px-4 py-2 border border rounded-full cursor-Pointer ${selectedCategory === item ? 'bg-blue-50 text-blue-700':'text-gray-500 text-gray-400'}`}key={item}>{item}</span>
          ))
          }
          <div>
            <br/>
            <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
              {
                loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
                :<Hash className='w-5'/>
              }
              Generte article
            </button>
          </div>
         
          {/* </div> */}
          
          <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-rose-500 to-red-600 text-white px-4 py-2 text-sm rounded-lg cursor-pointer'>
            {
              loading ? <span className='w-4 h-5 rounded-full border-4 border-t-transparent animate-spin'></span>
              : <Eraser className='w-5'/>
            }
            Remove Background
          </button>
        </form>
        {/* right side */}
        <br/>
        <div className='w-full max-w-lg p-4 bg-white rounded-b-lg flex flex-col border border-gray-200 min-h-96'>
        <div className='flex items-center gap-3'>
          <Eraser className='w-5 h-5 text-blue-400'/>
          <h1>Processed Image</h1>
        </div>
        { ! content ? (
          <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-500'>
              <Eraser className='w-10 h-16' />
              <p>Upload an Image and click "Remove Background" to get started</p>
              </div>
          </div>
        ):(
          // <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-700'>
          //   <div className='reset-tw'>
          //     <Markdown>{content}</Markdown>
          //   </div>
          // </div>
          <img src={content} alt='image' className='mt-2 w-full'/>
        )}
        </div>
      </div>
    </div>
  )
}

export default RemoveBackground
