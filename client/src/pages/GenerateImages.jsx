
import { useNavigate} from 'react-router-dom'
import { assets } from '../assets/assets'
import { Edit, Hash, Sparkles,Image } from 'lucide-react'
import { useState } from 'react'

function GenerateImages() {

const imageStyle =[ 'Realistic' ,'Ghibli style','Anine Style bro','Cartoon Style','Fantasy Style','Realistic Style','2D Style','shubham style' ]

  const navigate = useNavigate()
  
  const [loading,setLoading] = useState(false)
  const [content,setContent] = useState('')
  const [input,setInput] = useState('')
  const [publish,setPublish] = useState(false)
  const [selectedCategory,setSelectedStyle]= useState('Realistic')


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
          <h1 className='text-xl font-semibold'>AI Image  Generator</h1>
          </div>
          <p className='mt-6 text-sm font-medium '>Describe Your Image</p>
          <textarea onChange={(e) =>setInput(e.target.value)} value={input} rows={4}  className='w-full p-2 px-4 mt-3 outline-none text-sm rounded-md border border-gray-400 hover:bg-pink-200 hover:text-green-600' placeholder='Describe what you want to see in the image...' required/>
          
        
          <p className='mt-4 text-sm font-medium '>Style</p>
          <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/12'>
          {imageStyle.map((item)=>(
            <span onClick={()=> setSelectedStyle(item)}className={ `text-xs px-4 py-2 border border rounded-full cursor-Pointer ${setSelectedStyle === item ? 'bg-blue-50 text-blue-700':'text-gray-500 text-gray-400'}`} key={item}>{item}</span>
          ))
          }
          <div className='my-5 flex items-center gap-2'>
            <label className='relative cursor-pointer'>
            <input type="checkbox" onChange={(e)=> setPublish(e.target.checked)} checked={publish} className='sr-only peer'/>
            <div className='w-9 h-5 bg-slate-200 rounded-full peer-checked:bg-green-600 transition'></div>
            <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4'></span>
            </label>
            <p className='text-sm'>Make this image Public</p>
          </div>
          <div >

            <br/>
            <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
              {
                loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
                :<Image className='w-5'/>
              }
              Generte Image
            </button>
          </div>
         
          </div>
        </form>
        {/* right side */}
        <br/>
        <div className='w-full max-w-lg p-4 bg-white rounded-b-lg flex flex-col border border-gray-200 min-h-96 max-h[600px] '>
        <div className='flex items-center gap-3'>
          <Image className='w-5 h-5 text-blue-400'/>
          <h1>Generated titles</h1>
        </div>
        { 
        ! content ? (
          <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-500'>
              <Image className='w-10 h-16' />
              <p>Enter a topic abd click "Generate Article" to get started</p>
              </div>
          </div>
        ):(
          <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-700'>
            <div className='reset-tw'>
             <img src={content} alt='image' className='w-full h-full'/>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

export default GenerateImages
