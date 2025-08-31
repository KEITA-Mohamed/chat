import UserModel, {IUser} from "../database/models/user.model.ts";
import {CreateUserInput} from "../types/user.types.ts";


export const findUsers = ()=>{
    return UserModel.find().select('-password');
}
export const findByEmail = (email: string)=> {
    return UserModel.findOne({email});
}
export const findUserById = (id: string)=>{
    return UserModel.findById(id);
}
export const createUser = async (userData: CreateUserInput): Promise<IUser> =>{

    try{
        const hashedPassword = await UserModel.hashPassword(userData.password);

        const newUser =  new UserModel({
            username: userData.username,
            email: userData.email,
            password: hashedPassword,
        })

        return await newUser.save();

    }catch(e){
        throw e;
    }
}