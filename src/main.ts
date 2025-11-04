import express,{Request,Response} from 'express';
import {userService} from "./services/user.service";
import {IUserDTO} from "./interfaces/user.interface";
import mongoose from "mongoose";

const app=express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));



app.get('/users', async (req:Request,res:Response)=>{
    const data =await userService.getAll()
    res.json(data);
})

app.post("/users",async (req:Request,res:Response)=>{
    const user=req.body as IUserDTO;
    const result = await userService.create(user);
    res.json(result);
})

app.get('/users/:userId',async (req:Request,res:Response)=>{
    const {userId}=req.params;
    const result=await userService.getById(userId);
    res.json(result);
})



const dbConnection=async ()=>{
    let dbCon=false;
    while(!dbCon){
        try {
            console.log("Connecting to database.....");
            await mongoose.connect("mongodb+srv://anton:Anton24031976@cluster0.aji6l.mongodb.net/nodejs-express-DB");
            dbCon = true;
            console.log("Database avaliable!!!");
        }catch (e){
            console.log("Datanbase unavaliable,wait 3 seconds",e);
            await new Promise(resolve=>setTimeout(resolve,3000));
        }
    }
}



const start=async ()=>{
    try {
         await dbConnection();
        app.listen(5000,()=>{
            console.log("Server running on port 5000...");
        })
    }catch (e) {
        console.log("error",e);
    }}

start()