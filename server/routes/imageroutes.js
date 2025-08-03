import express from 'express'
import { removeBgimage } from '../controllers/imagecontroller.js'
import upload from '../middlewares/multer.js'
import authUser from '../middlewares/auth.js'

const imageRouter=express.Router()


imageRouter.post('/remove-bg',upload.single('image'),authUser,removeBgimage)


export default imageRouter