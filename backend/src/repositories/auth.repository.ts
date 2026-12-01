import { userRepository } from "./user.repository.js";

export const findUserByEmail = async (email : string) => {
    return await userRepository.findOne({
        where : {email}
    })
}

export const findUserById = async (id : number) => {
    return await userRepository.findOne({
        where : {id}
    })
}