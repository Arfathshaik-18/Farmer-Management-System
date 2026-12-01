import { Request, Response } from "express";
import {
    createAnswer,
    getEnrollmentAnswers
} from "../service/enrollmentResponses.service.js";

export const saveAnswer = async (
    req: Request,
    res: Response
) => {
    try {

        const enrollment_id = Number(
            req.params.enrollment_id
        );

        const technician_id = req.user?.id;

        const { answers } = req.body;

        if (!technician_id) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        if (!Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: "Answers must be an array"
            });
        }

        const result = await createAnswer(
            enrollment_id,
            technician_id,
            answers
        );

        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error: any) {

        if (error.message === "Enrollment not found") {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        if (
            error.message ===
            "You are not the authorized technician"
        ) {
            return res.status(403).json({
                success: false,
                message: error.message
            });
        }

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

export const getResponses = async (req: Request, res: Response) => {
    try {
        const enrollment_id = Number(req.params.enrollment_id);
        const userType = req.user?.type;

        if (!userType) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const answers = await getEnrollmentAnswers(
            enrollment_id,
            userType,
            req.user?.id
        );

        return res.status(200).json({
            success: true,
            data: answers
        });

    } catch (error: any) {

        if (error.message === "Enrollment not found") {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        if (error.message === "You are not the authorized technician") {
            return res.status(403).json({
                success: false,
                message: error.message
            });
        }

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};