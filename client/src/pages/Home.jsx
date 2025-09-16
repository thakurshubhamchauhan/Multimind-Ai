import React from 'react'
import Navbar from '../Component/Navbar'
import Hero from '../Component/Hero'
import AiTools from '../Component/AiTools'
import Plan from '../Component/Plan'
import Footer from '../Component/Footer'

function Home() {
  return (
    <div>
    <Navbar />
    <Hero />
    <AiTools />
    <Plan/>
    <Footer/>
    <h1>home</h1>
    </div>
  )
}

export default Home
