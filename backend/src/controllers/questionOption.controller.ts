import { Request, Response } from "express";
import { postOption, viewOptions, editQuestionOption, removeQuestionOption, assignChildQuestion } from "../service/questionOption.service.js";

export const createOption = async (
    req: Request,
    res: Response
) => {

    try {

        const question_id = Number(req.params.question_id);
        const { option, displayOrder } = req.body;

        if (!question_id || !option || !displayOrder) {
            return res.status(400).json({
                success: false,
                message: "questionId, option and displayOrder are required"
            });
        }

        const response = await postOption(
            question_id,
            option,
            displayOrder
        )

        res.status(200).json({
            success: true,
            message: "Option created successfully",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }

}

export const getOptions = async (
    req: Request,
    res: Response
) => {

    try {

        const question_id = Number(req.params.question_id);
        const response = await viewOptions(question_id);

        res.status(200).json({
            success: true,
            message: "All options",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const updateOption = async (
    req: Request,
    res: Response
) => {

    try {

        const id = Number(req.params.id);
        const { option, displayOrder } = req.body;

        const response = await editQuestionOption(id, option, displayOrder);

        res.status(200).json({
            message: "Option Updated successfully",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const deleteOption = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);

        if (!id || id < 1) {
            return res.status(400).json({
                success: false,
                message: "Valid question option id is required"
            });
        }

        const response = await removeQuestionOption(id);

        res.status(200).json({
            success: true,
            message: "Option removed successfully",
            data: response
        })


    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const assignChildQuestionController = async (
    req: Request,
    res: Response
) => {

    try {

        const optionId =
            Number(req.params.id);

        const childQuestionId =
            req.body.childQuestionId !== null &&
                req.body.childQuestionId !== undefined
                ? Number(req.body.childQuestionId)
                : null;

        if (childQuestionId !== null && childQuestionId < 1) {
            return res.status(400).json({
                success: false,
                message: "Valid childQuestionId is required"
            });
        }


        // -----------------------------------------
        // Validate option ID
        // -----------------------------------------

        if (!optionId || optionId < 1) {
            return res.status(400).json({
                success: false,
                message: "Valid option id is required"
            });
        }


        // -----------------------------------------
        // Validate child question ID
        // -----------------------------------------

        if (
            !childQuestionId ||
            Number(childQuestionId) < 1
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Valid childQuestionId is required"
            });
        }


        // -----------------------------------------
        // Service
        // -----------------------------------------

        const response =
            await assignChildQuestion(
                optionId,
                childQuestionId
            );


        return res.status(200).json({
            success: true,
            message:
                "Child question assigned successfully",
            data: response
        });

    } catch (err: any) {

        return res.status(400).json({
            success: false,
            message:
                err.message ||
                "Failed to assign child question"
        });
    }
};