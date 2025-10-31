import express, {urlencoded,Request,Response} from 'express';
import * as mongoose from "mongoose";
import {userService} from "./services/user.service";
import {IUserDTO} from "./interfaces/user.interface";

const app=express();

app.use(express.json());
app.use(urlencoded({ extended: true }));

app.get("/user",async (req:Request,res:Response)=>{
   const result= await userService.getAll()
    res.json(result);
})
app.post("/user",async (req:Request,res:Response)=>{
    const user=req.body as IUserDTO;
    const result=await userService.create(user);
    res.json(result);
})

app.get("/user/:id",async (req:Request,res:Response)=>{
    const id=req.params.id;
    const result=await userService.getById(id);
    res.json(result);
})


const dbConnection=async ()=>{
    let dbCon=false
    while (!dbCon){
        try {
            "Connecting to db...."
            await mongoose.connect("mongodb+srv://anton:Anton24031976@cluster0.aji6l.mongodb.net/nodejs-express-db");
            dbCon=true;
            console.log("Database available!!!");
        }catch (error) {
            console.log("Database unavailable,wait 3 seconds");
            await new  Promise(resolve => setTimeout(resolve, 3000));
        }
    }
}

const start =async ()=>{
    try{
        await dbConnection();
        app.listen(5000,()=>{
            console.log("Server listening on port 5000");
        });
    }catch (error) {
        console.error(error);
    }
}

start()