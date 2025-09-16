import React from 'react'
import { useNavigate} from 'react-router-dom'
import { assets } from '../assets/assets'
import { Edit, Hash, Sparkles,Scissors } from 'lucide-react'
import { useState } from 'react'

function RemoveObject() {

 
  const navigate = useNavigate()
  
  const [input,setInput]= useState('')
  const [object,setObject] = useState('')
  const [loading,setLoading] = useState(false)
  const [content,setContent] = useState('')

  const onSubmitHandler = async (e)=>{
    e.preventDefault();
  }

  return (
     <div className='h-full p-6 flex justify-center flex-wrap items-start gap-4 text-slate-900'>
      <nav className='w-full px-8 min-h-15 flex items-center justify-between border-b border-gray-200'>
      <img className='cursor-pointer w-32 sm:w-44' src={assets.logo} alt='' onClick={() => navigate('/')}/>
      </nav>
      <div>
        {/* left coloum bhai */}
        <form onSubmit={onSubmitHandler} className='w-full max-w-lg bg-white rounded-lg border-gray-300'>
          <div className='flex items-center gap-3'>
            <Sparkles className='min-w-9 text-blue-600'/>
          <h1 className='text-xl font-semibold'>Object Removal</h1>
          
          </div>
          <p className='mt-6 text-sm font-medium '>Upload Image</p>
          <input onChange={(e)=>setInput(e.target.files[0])} type='text' accept='image/' className='w-full p-2 px-4 mt-3 outline-none text-sm rounded-md border border-gray-400 hover:bg-pink-200 hover:text-green-600' placeholder='The Future of Artificial Intelligence is...' required/>
          
        
          <p className='mt-4 text-sm font-medium '>Describe Object Name to REMOVE</p>
          <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/12'>
          <textarea onChange={(e)=>setObject(e.target.value)} value={object} rows={4} className='w-full p-4 px-3.5 mt-2 outline-none text-sm rounded-md border border-gray-400 ' placeholder='e.g- watch or Spoon, only single name ' required/>
          
  
          <div>
            <br/>
            <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
              {
                loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
                :<Scissors className='w-5'/>
              }
              Remove Object
            </button>
          </div>
         
          </div>
        </form>
        {/* right side */}
        <br/>
        <div className='w-full max-w-lg p-4 bg-white rounded-b-lg flex flex-col border border-gray-200 min-h-96 max-h[600px] '>
        <div className='flex items-center gap-3'>
          <Scissors className='w-5 h-5 text-blue-400'/>
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>
        { ! content ? (
          <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-500'>
              <Scissors className='w-10 h-16' />
              <p>Upload an image click "Remove Object" to get started</p>
              </div>
          </div>
        ):(
          <img src={content} alt='image' className='mt-3 w-full h-full'/>
        )}
        </div>
      </div>
    </div>
  )
}

export default RemoveObject
