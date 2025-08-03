import express from 'express'
import { clerkWebhooks, userCredits } from '../controllers/usercontroller.js'
import authUser from '../middlewares/auth.js';
import {buycredit} from '../controllers/usercontroller.js'

const userRouter=express.Router();

userRouter.post('/webhooks',clerkWebhooks);
userRouter.get('/credits',authUser,userCredits)
userRouter.post('/buy-credit',authUser,buycredit);

export default userRouter