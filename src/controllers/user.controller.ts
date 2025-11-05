import {Request,Response}   from "express";
import {userService} from "../services/user.service";
import {IUserDTO} from "../interfaces/user.interface";
import {StatusCodesEnum} from "../enums/status-codes.enum";


class UserController{
    public async getAll(req:Request,res:Response){
        const data= await userService.getAll()
        res.status(StatusCodesEnum.OK).json(data);
    }
    public async create(req:Request,res:Response){
        const dto=req.body as IUserDTO
        const data= await userService.create(dto)
        res.status(StatusCodesEnum.CREATED).json(data);
    }
    public async getById(req:Request,res:Response){
        const {userId}=req.params;
        const data= await userService.getById(userId)
        res.status(StatusCodesEnum.OK).json(data);
    }
};

export const userController=new UserController();