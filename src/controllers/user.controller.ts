import { Request, Response } from "express";

import { StatusCodesEnum } from "../enums/status-codes.enum";
import { IUserDTO } from "../interfaces/user.interface";
import { userService } from "../services/user.service";

class UserController {
    public async getAll(req: Request, res: Response) {
        const data = await userService.getAll();
        res.status(StatusCodesEnum.OK).json(data);
    }
    public async create(req: Request, res: Response) {
        const dto = req.body as IUserDTO;
        const data = await userService.create(dto);
        res.status(StatusCodesEnum.CREATED).json(data);
    }
    public async getById(req: Request, res: Response) {
        const { userId } = req.params;
        const data = await userService.getById(userId);
        res.status(StatusCodesEnum.OK).json(data);
    }
    public async updateById(req: Request, res: Response) {
        const { userId } = req.params;
        const dto = req.body as IUserDTO;
        const result = await userService.updateById(userId, dto);
        res.status(StatusCodesEnum.NO_CONTENT).json(result);
    }
    public async deleteById(req: Request, res: Response) {
        const { userId } = req.params;
        const result = await userService.deleteById(userId);
        res.status(StatusCodesEnum.NO_CONTENT).json(result);
    }
}

export const userController = new UserController();
