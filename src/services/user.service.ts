import {userRepository} from "../repositories/user.repository";
import {IUser, IUserDTO} from "../interfaces/user.interface";

class UserService{
    public async getAll():Promise<IUser[]>{
        return await userRepository.getAll()
    }
    public async create(user:IUserDTO):Promise<IUser> {
        return await userRepository.create(user)
    }
    public async getById(userId:string):Promise<IUser> {
        return await userRepository.getById(userId)
    }
}
export const userService = new UserService();