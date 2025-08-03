import 'dotenv/config'

import express from 'express'
import cors from 'cors'
import connectDb from './config/mongodb.js'
import userRouter from './routes/userroutes.js'
import imageRouter from './routes/imageroutes.js'

//app config

const port=process.env.port || 4000
const app=express()
await connectDb()

//middlewares
app.use(express.json())
app.use(cors())

//api routes
app.get('/',function(req,res){
    res.send("hi this is server")
})

app.use('/api/user',userRouter);
app.use('/api/image',imageRouter);

app.listen(port,()=>{
    console.log("server is running...")
})
