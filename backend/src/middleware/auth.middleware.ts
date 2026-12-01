import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import dotenv from "dotenv"
import { UserRole } from "../entity/User.js";
dotenv.config()

export interface AuthUser {
    id: number;
    type: "USER" | "TECHNICIAN";
    role?: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}

export const verifyToken = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Authorization header missing"
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Token missing"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as AuthUser

        console.log("DECODED TOKEN:", decoded);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        if (req.user.type !== "USER") {
            return res.status(403).json({
                message: "Access denied",
            });
        }

        if (!req.user.role) {
            return res.status(403).json({
                message: "User role is missing",
            });
        }

        if (!allowedRoles.includes(req.user.role as UserRole)) {
            return res.status(403).json({
                message: "You dont have permission to access this resource"
            })
        }

        next();
    }
}

export const authorizeUserType = (...allowedTypes : ("USER" | "TECHNICIAN") [] ) => {

    return (req : Request, res : Response, next : NextFunction) => {

        if (!req.user) {
            return res.status(401).json({
                message : "Unauthorized"
            }) 
        }

        if (!allowedTypes.includes(req.user.type)) {
            return res.status(403).json({
                message: "You do not have permission to access this resource",
            });
        }

        next();
    }
}

export const authorizeEnrollmentResponseView = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    const user = req.user;

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }

    // Admin / Super Admin
    if (
        user.type === "USER" &&
        (
            user.role === "ADMIN" ||
            user.role === "SUPER_ADMIN"
        )
    ) {
        return next();
    }

    // Technician
    if (user.type === "TECHNICIAN") {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: "Access denied"
    });
};