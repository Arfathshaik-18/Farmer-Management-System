import { 
    findUserByEmail, 
    getFieldOfficersCount,
    findUserById, 
    createUser, 
    getUsers, 
    getUser, 
    deleteUser,
    updateUser, 
    getDeletedUsers
} from "../repositories/user.repository.js";

import { User } from "../entity/User.js";

export const addUser = async (userData : Partial<User>) => {
    const existingUser = await findUserByEmail(userData.email!);

    if (existingUser) {
        throw new Error("User already exists.")
    }

    return await createUser(userData);
}

export const viewUsers = async () => {
    return await getUsers();
}

export const viewFieldOfficersCount = async () => {
    return await getFieldOfficersCount();
}

export const viewUser = async(id : number) => {
    const user = await getUser(id);

    if (!user) {
        throw new Error("User not found")
    }

    return await getUser(id);
}

export const removeUser = async (id : number) => {
    const result = await deleteUser(id);

    if (result.affected === 0) {
        throw new Error("User not found")
    }  

    return result;
}

export const editUser = async (id : number , userData : Partial<User>) => {
    const user = await findUserById(id);

    if (!user) {
        throw new Error("User Not Found")
    }

    if (userData.role === "Super Admin") {
        throw new Error("Super Admin already exists")
    }

    const result = await updateUser(id, userData);

    return result;

}

export const getRemovedUsers = async () => {
    return await getDeletedUsers();
}