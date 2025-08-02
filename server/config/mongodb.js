import mongoose from "mongoose";

const connectDb=async ()=>{

    mongoose.connection.on('connected',()=>{
        console.log("database is connected")
    })

    await mongoose.connect(`${process.env.MONGODB_URI}/bg-removal`);

}

export default connectDb