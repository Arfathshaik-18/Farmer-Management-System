import { IsNull, Not } from "typeorm";
import AppDataSource from "../config/data-source.js";
import { User } from "../entity/User.js";
import bcrypt from "bcrypt";

export const userRepository = AppDataSource.getRepository(User);

export const findUserByEmail = async (email: string) => {
    return await userRepository.findOne({
        where: { email }
    })
}

export const findUserById = async (id: number) => {
    return await userRepository.findOne({
        where: { id }
    })
}

export const createUser = async (userData: Partial<User>) => {

    const hashedPassword = await bcrypt.hash(
        userData.password!,
        10
    )

    const user = userRepository.create({ ...userData, password: hashedPassword });

    return await userRepository.save(user);
}

export const getUsers = async () => {
    return await userRepository.find();
}

export const getFieldOfficersCount = async () => {
    return await userRepository.count({
        where: {
            role: "Field Officer"
        }
    });
}

export const getUser = async (id: number) => {
    return await userRepository.findOneBy({ id })
}

export const deleteUser = async (id: number) => {
    const user = await userRepository.findOne({
        where: { id }
    });

    if (!user) {
        throw new Error("User not found");
    }

    if (user.role === "Super Admin") {
        throw new Error("Super Admin cannot be deleted.");
    }

    await userRepository.softDelete({ id })

    return {
        message: "User deleted successfully"
    };
}

export const updateUser = async (id: number, userData: Partial<User>) => {
    return await userRepository.update(
        { id: id },
        userData
    )
}

export const getDeletedUsers = async () => {
    return await userRepository.find({
        withDeleted: true,
        where: {
            deletedAt: Not(IsNull())
        }
    })
}