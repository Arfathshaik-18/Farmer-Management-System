import { Request, Response } from "express";

import {
    addProgram,
    viewPrograms,
    viewProgram,
    removeProgram,
    editProgram,
    getRemovedPrograms
} from "../service/program.service.js";

export const createProgram = async (
    req: Request,
    res: Response
) => {
    try {
         const userId = req.user?.id;

        const programData = {
            ...req.body,
            createdBy: userId
        };
        const program = await addProgram(programData);
        res.status(200).json({
            message: "Program created successfully!",
            data: program
        })

    } catch (err: any) {
    console.log(err);

    if (err.message === "start date must be before end date") {
        return res.status(400).json({
            message : err.message
        })
    }

    if (err.code === "23505") {
        return res.status(409).json({
            message: "Program already exists"
        });
    }

    return res.status(500).json({
        message: "Failed to create program"
    });
}
}

export const getPrograms = async (
    req: Request,
    res: Response
) => {
    try {
        const programs = await viewPrograms();
        res.status(200).json({
            message: "All Programs details",
            data: programs
        })

    } catch (err: any) {
        res.send(500).json({
            message: err.message
        })
    }
}

export const getProgram = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const program = await viewProgram(id);
        res.status(200).json({
            message: "Program Details",
            data: program
        })

    } catch (err: any) {
        if (err.message === "Program not found") {
            res.status(404).json({
                message: err.message
            })
        }
        res.status(500).json({
            message: err.message
        })
    }
}

export const deleteProgram = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const result = await removeProgram(id);
        res.status(200).json({
            message: "Program removed successfully!",
            data: result
        })

    } catch (err: any) {
        if (err.message === "Program not found") {
            res.status(404).json({
                message: err.message
            })
        }
        res.status(500).json({
            message: err.message
        })
    }
}

export const updateProgram = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const program = await editProgram(id, req.body);
        res.status(200).json({
            message: "Program details updated successfully",
            data: program
        })

    } catch (err: any) {
        if (err.message === "Program not found") {
            res.status(404).json({
                message: err.message
            })
        }
        res.send(500).json({
            message: err.message
        })
    }
}

export const getDeletedPrograms = async (
    req: Request,
    res: Response
) => {
    try {
        const result = await getRemovedPrograms()
        res.status(200).json({
            message: "Deleted Programs List",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}