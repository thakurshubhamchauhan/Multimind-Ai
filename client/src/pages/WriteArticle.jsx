import React from 'react'
import { useNavigate} from 'react-router-dom'
import { assets } from '../assets/assets'
import { Edit, Pointer, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@clerk/clerk-react'
import Markdown from 'react-markdown';
import toast from 'react-hot-toast'


import.meta.env.VITE_BASE_URL;
function WriteArticle() {

const articleLength =[
  {length: 800, text:'Short (500-800 words)'},
  {length: 999, text:'Medium (800-900 words and max-999)'}
]
  const navigate = useNavigate()
  const[selectedLength,setSelectedLength] = useState(articleLength[0])
  const [loading,setLoading] = useState(false)
  const [content,setContent] = useState('')

  const {getToken} = useAuth()
  
  const onSubmitHandler = async (e)=>{
    e.preventDefault();
    try {
      setLoading(true)
      const prompt = `write an article about ${input} in ${selectedLength.text}`
      const {data} = await axios.post('/api/ai/generate-article',{prompt,length:selectedLength.length},{
        Headers:{Authorization: `Bearer${await getToken()}`}
      })
if(data.success){
  setContent(data.content)
}else{
  toast.error(data.message)
}

    } catch (error) {
       toast.error(error.message)
    }
setLoading(false)

  }
  return (
    <div className='justify-center flex flex-col items-start  h-screen'>
      <nav className='w-full px-8 min-h-15 flex items-center justify-between border-b border-gray-200'>
      <img className='cursor-pointer w-32 sm:w-44' src={assets.logo} alt='' onClick={()=>navigate('/')}/>
      </nav>
      <div>
        {/* left coloum bhai */}
        <form onSubmit={onSubmitHandler}  className='w-full max-w-lg bg-white rounded-lg border-gray-300'>
          <div className='flex items-center gap-3'>
            <Sparkles className='min-w-9 text-blue-600'/>
          <h1 className='text-xl font-semibold'>Article Comfiguration.</h1>
          
          </div>
          <p className='mt-6 text-sm font-medium '>Article Topic</p>
          <input  type='text' className='w-full p-3 px-4 mt-3 outline-none text-sm rounded-md border border-gray-400 hover:bg-pink-200 hover:text-green-600' placeholder='The Future of Artificial Intelligence is...' required/>
          

          <p className='mt-6 text-sm font-medium '>Article Length</p>
          <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/12'>
          {articleLength.map((item,index)=>(
            <span onClick={()=> setSelectedLength(item)}className={ `text-xs px-4 py-2 border border rounded-full cursor-Pointer ${selectedLength.text === item.text ? 'bg-blue-50 text-blue-700':'text-gray-500 text-gray-400'}`}key={index}>{item.text}</span>
          ))
          }
          <div>
            <br/>
            <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
              {
                loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
                :<Edit className='w-5'/>
              }
              Generte article
            </button>
          </div>
         
          </div>
        </form>
        {/* right side */}
        <br/>
        <div className='w-full max-w-lg p-4 bg-white rounded-b-lg flex flex-col border border-gray-200 min-h-96 max-h[600px]'>
        <div className='flex items-center gap-3'>
          <Edit className='w-5 h-5 text-blue-400'/>
          <h1>Generated Article</h1>
        </div>
        { ! content ? (
          <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-500'>
              <Edit className='w-9 h-9' />
              <p>nter a topic abd click "Generate Article" to get started</p>
              </div>
          </div>
        ):(
          <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-700'>
            <div className='reset-tw'>
              <Markdown>{content}</Markdown>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

export default WriteArticle
