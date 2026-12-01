import { Request, Response } from "express";
import { login, changePasswordService } from "../service/auth.service.js";


// Login
export const loginUser = async (
    req: Request,
    res: Response
) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({
                message: "Email and Paswword are required"
            })
        }

        const result = await login(email, password);

        res.status(200).json({
            message: "Login Succesfull",
            ...result
        })

    } catch (err: any) {
        res.status(401).json({
            message: err.message
        })
    }
}

//chnage Password
export const changePasswordController = async (
    req: Request,
    res: Response
) => {
    try {

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const {
            currentPassword,
            newPassword,
        } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Current password and new password are required",
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                message: "New password must be at least 6 characters",
            });
        }

        const result = await changePasswordService(
            req.user.id,
            req.user.type,
            currentPassword,
            newPassword
        );

        return res.status(200).json(result);

    } catch (error: any) {

        return res.status(400).json({
            message: error.message,
        });
    }
};