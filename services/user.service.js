const {userRepository} = require("../repositories/user.repository");
const {read} = require("./fs.service");

class UserService{
    async getAllUsers(){
        return await userRepository.getAll()
    }
    async getById(id){
     return await userRepository.getById(id)
    }
    async create(user){
        return await userRepository.create(user)
    }
    async update(id,user){
       return  await userRepository.update(id,user)
    }
   async updateOneField(id,dto){
        return await userRepository.updateOneField(id,dto)
   }
   async deleteOne(id){
        return await userRepository.deleteOne(id)
   }

}

const userService = new UserService();
module.exports={
    userService
};
