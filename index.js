import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
dotenv.config({}); 
const app=express();
const corsOptions ={
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Set your deployed frontend URL in .env as FRONTEND_URL
    credentials:true,
};
app.use(cors(corsOptions));
//app.use("/api/application",applicationRoute);
//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
//const PORT=process.env.PORT || 5000;

let isConnected=false;
async function connectToMongoDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            useNewUrlParser:true,
            useUnifiedTopology:true,
        });
        isConnected=true;
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

app.use((req,res,next)=>{
    if(!isConnected){
        connectToMongoDB().then(()=>{
            next();
        });
    } else {
        next();
    }
});

//api's
app.use("/api/v1/user",userRoute);
app.use("/api/v1/company",companyRoute);
app.use("/api/v1/job",jobRoute);
app.use("/api/v1/application",applicationRoute);
app.get("/",(req,res)=>{
    res.send("Welcome to the Job Portal API");
});
//"http://localhost:8000/api/v1/user/register"
//"http://localhost:8000/api/v1/user/login"
//"http://localhost:8000/api/v1/user/profile/update"


// For Vercel serverless deployment, export the app
export default app;
//module.exports=app;
