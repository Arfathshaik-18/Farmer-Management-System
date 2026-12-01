import { Request, Response } from "express";
import {
    postFormTemplate,
    viewFormTemplate,
    updateFormTemplate
} from "../service/formTemplate.service.js";

export const createFormTemplate = async (
    req: Request,
    res: Response
) => {
    try {

        const  program_id  = req.params.program_id
        const { name } = req.body;

        if (!program_id || !name) {
            return res.status(400).json({
                success: false,
                message: "programId and name are required"
            });
        }

        const response = await postFormTemplate(name, Number(program_id));

        res.status(200).json({
            success: true,
            message: "Form Template created successfully",
            data: response
        })


    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getFormTemplate = async (
    req: Request,
    res: Response
) => {
    try {

        const program_id = Number(req.params.program_id)

        if (isNaN(program_id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid program ID"
            });
        }

        const response = await viewFormTemplate(program_id);

        res.status(200).json({
            success: true,
            message: "Template for this program",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const editFormTemplate = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);
        const { name } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid form template ID"
            });
        }

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Template name is required"
            });
        }

        const formTemplate = await updateFormTemplate(
            id,
            name
        );

        return res.status(200).json({
            success: true,
            message: "Form template updated successfully",
            data: formTemplate
        });

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}