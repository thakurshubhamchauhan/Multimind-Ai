import { response } from "express";
import { OpenAI } from "openai";
import sql from "../configs/db.js"
import { clerkClient } from "@clerk/express";
import axios from 'axios';
import { generateArticle } from "../controllers/aiControllers.js"
import {v2 as cloudinary} from 'cloudinary'
const AI = new OpenAI(
    api_key = process.env.GEMINI_API_KEY,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)



export const generateArticle = async (req, res)=> {
  try {
    const {userId} = req.auth();
    const {promt, length} = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== 'premium' && free_usage >=10 ){
      return res.json({sucess: false, message: "Limit reached.Upgrade to continue."})
    }
const FormData = new FormData()
FormData.append('prompt', promt)
await axios.post("https://clipdrop-api.co/text-to-image/v1",FormData, {
  Headers: { 'x-api-key': YOUR_API_KEY,},
  responseType:"arraybuffer",x
})

const base64Image =`data:image/png;base64,${Buffer.from(data,'binary').toString('base64Image')}`

const {secure_url} = await cloudinary.uploader.upload(base64Image)

    await sql `INSERT INTO creations (user_id,content,type,publish) VALUES (${userId}, ${promt}, ${secure_url},'image',${publish ?? false})`;

    res.json({sucess: true, content:secure_url})

    
  } catch (error) {
    console.log(error.messages);
    res.json({sucess:false,message:error.message})
    
    
  }
}

export const generateBlogTitle = async (req, res)=> {
  try {
    const {userId} = req.auth();
    const {promt,length} = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== 'premium' && free_usage >=10 ){
      return res.json({sucess: false, message: "Limit reached.Upgrade to continue."})
    }

   const response = await AI.chat.completions.create(
    model="gemini-2.5-flash",
    messages=[
        {
          role:"user",
          content: promt, 

        },
        {
            temperature: 0.7,
            max_tokens: 99,

        },
    ]
)
    const content = response.choices[0].message.content

    await sql `INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId}, ${promt}, ${content},'Blog-title')`;

    if (plan !='premium' ) {
      await clerkClient.users.updateUserMetadata(userId,{
        privateMetadata:{
          free_usage: free_usage + 1
        }
      })
      
    }
    res.json({sucess: true, content})

    
  } catch (error) {
    console.log(error.messages);
    res.json({sucess:false,message:error.message})
    
    
  }
}




export const generateImage = async (req, res)=> {
  try {
    const {userId} = req.auth();
    const {promt,publish} = req.body;
    const plan = req.plan;
    

    if (plan !== 'premium' && free_usage >=10 ){
      return res.json({sucess: false, message: "This feature is only Avilble for premium plan"})
    }

  
    
    const content = response.choices[0].message.content

    await sql `INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId}, ${promt}, ${content},'Blog-title')`;

    if (plan !='premium' ) {
      await clerkClient.users.updateUserMetadata(userId,{
        privateMetadata:{
          free_usage: free_usage + 1
            
        }
      })
      
    }
    res.json({sucess: true, content})

    
  } catch (error) {
    console.log(error.messages);
    res.json({sucess:false,message:error.message})
    
    
  }
}


export const removeImageBackground = async (req, res)=> {
  try {
    const {userId} = req.auth();
    const image = req.file;
    const plan = req.plan;
    

    if (plan !== 'premium' && free_usage >=10 ){
      return res.json({sucess: false, message: "This feature is only Avilble for premium plan"})
    }

  const {secure_url} = await cloudinary.uploader.upload(image.path,{
    transformation:[
      {
        effect:'background_removal',
        background_removal:'remove_the_background'
      }
    ]
  }) 
    
    

    await sql `INSERT INTO creations (user_id,prompt,content,type,) VALUES (${userId}, 'Remove background from image' ${secure_url},'image')`;

    
    res.json({sucess: true, content: secure_url})

    
  } catch (error) {
    console.log(error.messages);
    res.json({sucess:false,message:error.message})
    
    
  }
}