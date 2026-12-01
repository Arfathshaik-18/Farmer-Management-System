import { Request, Response } from "express";

import {
    addUser,
    viewUsers,
    viewFieldOfficersCount,
    viewUser,
    removeUser,
    editUser,
    getRemovedUsers
} from "../service/user.service.js";

export const createUser = async (
    req: Request,
    res: Response
) => {
    try {
        const user = await addUser(req.body);
        res.status(200).json({
            message: "User Created Successfully!",
            data: user
        })

    } catch (err: any) {
        console.log(err);

        if (err.code === "23505") {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        return res.status(500).json({
            message: "Failed to create user"
        });
    }
}

export const getUsers = async (
    req: Request,
    res: Response
) => {
    try {
        const users = await viewUsers();
        res.status(200).json({
            message: "All Users",
            data: users
        })
        console.log(req)

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getUser = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const user = await viewUser(id)

        res.status(200).json({
            message: "User Details",
            data: user
        })

    } catch (err: any) {

        if (err.message === "User not found") {
            res.status(404).json({
                message: err.message
            })
        }

        res.status(500).json({
            message: err.message
        })
    }
}

export const deleteUser = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        await removeUser(id);
        res.status(200).json({
            message: "User removed successfully.",
        })
    } catch (err: any) {
        if (err.message === "User not found") {
            res.status(404).json({
                message: err.message
            })
        }
        res.status(500).json({
            message: err.message
        })
    }
}

export const updateUser = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const result = await editUser(id, req.body);
        res.status(200).json({
            message: "User updated successfully",
            data: result
        })

    } catch (err: any) {

        if (err.message === "User not found") {
            res.status(404).json({
                message: err.message
            })
        }

        res.status(500).json({
            message: err.message
        })
    }
}

export const getDeletedUsers = async (
    req: Request,
    res: Response
) => {
    try {
        const removedUsers = await getRemovedUsers();
        res.status(200).json({
            message: "Removed Users List",
            data: removedUsers
        })
    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}