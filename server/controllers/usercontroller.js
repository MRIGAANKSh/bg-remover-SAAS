import {Webhook} from 'svix';
import userModel from '../models/userModel.js';
//import razorpay from 'razorpay'

//api controller to manage clerk user with database
//http://localhost:4000/api/user/webhooks

const clerkWebhooks=async (req,res)=>{
    try {
        //create a svix instance with clerk webhook secret..
        const whook=new Webhook(process.env.CLERK_WEBHOOK_SECRET)
        await whook.verify(JSON.stringify(req.body),{
            "svix-id":req.headers["svix-id"],
            "svix-timestamp":req.headers["svix-timestamp"],
            "svix-signature":req.headers["svix-signature"],

        })

        const {data,type}=req.body

        switch(type){
            case "user.created":{

                const userData={
                    clerkId:data.id,
                    email:data.email_addresses[0].email_address,
                    firstname:data.first_name,
                    lastname:data.last_name,
                    photo:data.image_url

                }

                await userModel.create(userData);
                res.json({})
                break;
            }
            case "user.updated":{
                 const userData={
                    email:data.email_addresses[0].email_address,
                    firstname:data.first_name,
                    lastname:data.last_name,
                    photo:data.image_url

                }
                await userModel.findOneAndUpdate({clerkId:data.id},userData);
                res.json({})

                break;
            }
            case "user.deleted":{

                await userModel.findOneAndDelete({clerkId:data.id})
                res.json({})
                break;
            }
            default:
                break;
        }
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }
}






const userCredits=async (req,res)=>{

    try {
        const {clerkId}=req.body;

        const userData=await userModel.findOne({clerkId})

        res.json({success:true,credits:userData.creditBalance})
        
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
   
    }
}
const buycredit = async (req, res) => {
  try {
    const { clerkId } = req.body; // ✅ getting from middleware
    const user = await userModel.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.creditBalance += 5;
    await user.save();

    res.json({
      success: true,
      message: "Credits added successfully",
      creditBalance: user.creditBalance,
    });
  } catch (error) {
    console.error("Buy Credit Error:", error.message);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};


//gateway intialize
// const razorpayinstance=new razorpay(
//     key_id:process.env.RAZORPAY_KEYID,
//     key_secret:process.env.RAZORPAY_KEYSECRET,
// )

//api to make payment for credits
// const paymentrazorpay=async (req,res)=>{
//     try {
//         const {clerkId,planId}=req.body;
//         const userData=await userModel.findOne({clerkId});

//         if(!userData || !planId){
//             return res.json({success:false,message:"invalid credentails"})

//         }
//         let credits,plan,amount,date
//     } catch (error) {
//         console.log(error.message);
//     }
// }




export {clerkWebhooks,userCredits,buycredit}