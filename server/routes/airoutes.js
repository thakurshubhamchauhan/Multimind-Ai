import express from "express";
import { generateArticle, generateBlogTitle, generateImage, RemoveImageBackground } from "../controllers/aiController.js";
import RemoveObject from "../../client/src/pages/RemoveObject";

import {auth } from "../middlewares/auth.js";


aiRouter.post('/generate-article',auth,generateArticle)
aiRouter.post('/generate-blog-title',auth,generateBlogTitle)
aiRouter.post('/generate image',auth,generateImage)

aiRouter.post('/remove-image-background',upload.single('image'),auth,RemoveImageBackground)
aiRouter.post('/remove-image-object',upload.single('image'),auth,RemoveObject)
aiRouter.post('/resure-review',upload.single('resume'),auth,resumeReview)

export default aiRouter