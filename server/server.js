import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import { useReducer } from 'react'
import aiRouter from './routes/airoutes.js'

const app = express()

app.use(cors())
app.use(express())
app.use(clerkMiddleware())

app.get('/',(req,res)=>res.send('Server is Livel'))

app.use(requireAuth())

app.use('/api/ai',aiRouter)
app.use('/api/user',useReducer)

const PORT = process.env.PORT || 4000

app.listen(PORT,()=>{
  console.log('Server is running on port',PORT);
  
});
