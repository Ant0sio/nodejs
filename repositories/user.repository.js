const {read, write, clear} = require("../services/fs.service");

class UserRepository{
    async getAll(){
        return  await read();
    }
    async getById(id){
        const users=await read();
        const index=users.findIndex(user=>user.id===Number(id));
       return   users[index]?users[index]:"user not found";
    }
    async create(user){
        const users = await read();

            const newUser = {
            id:users.length?users[users.length-1].id+1:1,
            name:user.name,
            surname:user.surname,
            age:user.age,}
            users.push(newUser)
            await write(users);
            return newUser



    }
    async update(id,user){
        const users = await read();
        const index=users.findIndex(user=>user.id===Number(id));
            users[index].name=user.name;
            users[index].surname=user.surname;
            users[index].age=user.age;
            await write(users);
            return users[index]
    }
async updateOneField(id,dto){
        const users = await read();
        const index=users.findIndex(user=>user.id===Number(id));
        const user=users[index];
        if (user){
            for (const userKey in user) {
                for (const fieldKey in dto) {
                      if (userKey===fieldKey){
                                user[userKey]=dto[fieldKey];
                                             }
            }
        }
            await write(users);
            return users}

}
async deleteOne(id){
        const  users = await read();
        const index=users.findIndex(user=>user.id===Number(id));
        users.splice(index,1);
        await write(users);
        return users;}
}
const userRepository = new UserRepository();

module.exports={
    userRepository
}