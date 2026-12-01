import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { userRepository } from "../repositories/user.repository.js";
import { technicianRepository } from "../repositories/technician.repository.js";

//Login
export const login = async (email: string, password: string) => {

    const user = await userRepository.findOne({
        where: { email }
    });

    if (user) {

        const userPasswordMatch = await bcrypt.compare(password, user.password);

        if (!userPasswordMatch) {
            throw new Error("password and email dosnt match")
        }

        const token = await jwt.sign(
            { id: user.id, type: "USER", role: user.role },
            process.env.JWT_SECRET as string,
            {
                expiresIn: "1d",
            }
        );

        return {
            token,
            user: {
                id: user.id,
                name: user.fullName,
                email: user.email,
                role: user.role,
                type: "USER"
            }
        };
    }

    const technician = await technicianRepository.findOne({
        where: { email }
    });

    if (technician) {

        // Check technician status
        if (!technician.status) {
            throw new Error("Technician account is inactive");
        }

        const passwordMatch = await bcrypt.compare(
            password,
            technician.password
        );

        if (!passwordMatch) {
            throw new Error("email and password didnt match");
        }

        const token = jwt.sign(
            {
                id: technician.id,
                type: "TECHNICIAN",
                role : "Technician"
            },
            process.env.JWT_SECRET as string,
            {
                expiresIn: "1d",
            }
        );

        return {
            token,
            technician: {
                id: technician.id,
                name: technician.name,
                email: technician.email,
                type: "TECHNICIAN",
                role : "Technician"
            },
        };
    }

    throw new Error("Invalid email or password")


};

//change Password
export const changePasswordService = async (
    userId: number,
    type: "USER" | "TECHNICIAN",
    currentPassword: string,
    newPassword: string
) => {

    // USER
    if (type === "USER") {

        const user = await userRepository.findOne({
            where: {
                id: userId,
            },
        });

        if (!user) {
            throw new Error("User not found");
        }

        const passwordMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!passwordMatch) {
            throw new Error("Current password is incorrect");
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        user.password = hashedPassword;

        await userRepository.save(user);

        return {
            message: "Password changed successfully",
        };
    }


    // TECHNICIAN
    if (type === "TECHNICIAN") {

        const technician = await technicianRepository.findOne({
            where: {
                id: userId,
            },
        });

        if (!technician) {
            throw new Error("Technician not found");
        }

        const passwordMatch = await bcrypt.compare(
            currentPassword,
            technician.password
        );

        if (!passwordMatch) {
            throw new Error("Current password is incorrect");
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        technician.password = hashedPassword;

        await technicianRepository.save(technician);

        return {
            message: "Password changed successfully",
        };
    }

    throw new Error("Invalid account type");
};
