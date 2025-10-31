import {userRepository} from "../repositories/user.repository";
import {IUser, IUserDTO} from "../interfaces/user.interface";

class UserService {
    public getAll():Promise<IUser[]>{
        return userRepository.getAll()
    }
    public getById(userId:string):Promise<IUser> {
        return userRepository.getById(userId)
    }
    public create(user:IUserDTO):Promise<IUser> {
        return userRepository.create(user)
    }
}

export const userService = new UserService();