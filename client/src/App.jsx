
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashbord from './pages/Dashbord'
import WriteArticle from './pages/WriteArticle'
import BlogTitle from './pages/Blogtitle'
import GenerateImages from './pages/GenerateImages'
import RemoveBackground from './pages/RemoveBackground'
import RemoveObject from './pages/RemoveObject'
import ReviewResume from './pages/ReviewResume'
import Community from './pages/Community'
import {Toaster} from 'react-hot-toast'

function App() {
  return (
    <div>
      <Toaster/>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route  path='/write-article' element={<WriteArticle />}/>
           <Route path='/blog-titles' element={<BlogTitle />}/>
            <Route path='/generate-images' element={<GenerateImages />}/>

 <Route path='/remove-background' element={<RemoveBackground />}/>
  <Route path='/remove-object' element={<RemoveObject />}/>
   <Route path='/review-resume' element={<ReviewResume />}/>
        {/* <Route path='/ai' element={<Layout />}/> */}
        {/* <React path='/ai' element={<Layout />}/> */}
        <Route path='/ai' element={<Layout />}/>
        
         <Route index  path='/ai' element={<Dashbord />}/>
          
          
    <Route path='community' element={<Community />}/>
     </Routes> 
    </div>
  )
}

export default App

