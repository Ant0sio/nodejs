import { IUser, IUserDTO } from "../interfaces/user.interface";
import { userRepository } from "../repositories/user.repository";

class UserService {
    public async getAll(): Promise<IUser[]> {
        return await userRepository.getAll();
    }
    public async create(user: IUserDTO): Promise<IUser> {
        return await userRepository.create(user);
    }
    public async getById(userId: string): Promise<IUser> {
        return await userRepository.getById(userId);
    }
    public async updateById(id: string, dto: IUserDTO): Promise<IUser> {
        return await userRepository.updateById(id, dto);
    }
    public async deleteById(userId: string) {
        return await userRepository.deleteById(userId);
    }
}

export const userService = new UserService();
