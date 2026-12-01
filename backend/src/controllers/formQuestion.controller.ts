import { Request, Response } from "express";
import { addFormQuestion, viewFormQuestions, editFormQuestion , removeFormQuestion} from "../service/formQuestions.service.js";

export const createFormQuestion = async (
    req: Request,
    res: Response
) => {
    try {

        const {
            formTemplateId,
            question,
            questionType,
            required,
            displayOrder
        } = req.body;

        const newQuestion = await addFormQuestion(
            Number(formTemplateId),
            question,
            questionType,
            required,
            Number(displayOrder)
        );

        res.status(201).json({
            success: true,
            message: "Form question created successfully",
            data: newQuestion
        });

    } catch (error: any) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

export const getFormQuestions = async (
    req: Request,
    res: Response
) => {
    try {
        const formTemplateId = Number(req.params.formTemplateId);

        if (isNaN(formTemplateId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid form template ID"
            });
        }

        const questions = await viewFormQuestions(formTemplateId);

        res.status(200).json({
            success: true,
            message: "All Form Questions",
            data: questions
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const updateFormQuestion = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id)
        const data = req.body;

        const response = await editFormQuestion(id, data);

        res.status(200).json({
            success : true,
            message : "Question updated successfully",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const deleteFormQuestion = async (
    req: Request,
    res: Response
) => {

    try {

        const id = Number(req.params.id)

        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid form template ID"
            });
        }

        const response = await removeFormQuestion(id);

        res.status(200).json({
            message: "Question deleted successfully",
            data : response
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}