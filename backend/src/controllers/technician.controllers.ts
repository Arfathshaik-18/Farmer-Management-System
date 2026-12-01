import { Request, Response } from "express";
import { addTechnician, viewTechnicians, viewTechnician, removeTechnician, editTechnician ,findTechnician} from "../service/technician.service.js";

export const createTechnician = async (
    req : Request,
    res : Response
) => {
    try {

        const technician = await addTechnician(req.body);
        
        res.status(200).json({
            message : "Technician added successfully",
            data : technician
        })

    } catch (err : any) {

        if (err.message === "Technician already exists") {
            return res.status(409).json({
                message : err.message
            })
        }

        return res.status(500).json({
            message : "Failed to create Technician"
        })
    }
}

export const getTechnicians = async (
    req : Request,
    res : Response
) => {
    try {

        const technicians = await viewTechnicians();

        res.status(200).json({
            message : "All Technician Details.",
            data : technicians
        })

    } catch (err : any) {
        return res.status(500).json({
            message : err.message
        })
    }
}

export const getTechnician = async (
    req : Request,
    res : Response
) => {
    try {

        const id = Number(req.params.id);
        const technician = await viewTechnician(id);

        res.status(200).json({
            message : "Technician Details",
            data : technician
        })
        
    } catch (err : any) {

        if (err.message === "Technician not found") {
            res.status(404).json({
                message : err.message
            })
        }
        
        return res.status(500).json({
            message : err.message
        })
    }
}

export const deleteTechnician = async (
    req : Request,
    res : Response
) => {
    try {

        const id = Number(req.params.id);
        const response = await removeTechnician(id);

        res.status(200).json({
            message : "Technician deleted successfully.",
            data : response
        })


    } catch (err : any) {
        
        if (err.message === "Technician not found") {
            res.json({
                message : err.message
            })
        }

        res.status(500).json({
            message : err.message
        })
    }
}

export const updateTechnician = async (
    req : Request,
    res : Response
) => {
    try {

        const id = Number(req.params.id);
        const response = await editTechnician(id , req.body);
        res.status(200).json({
            message : "Technician updated successfully",
            data : response
        })

    } catch ( err : any) {

        if (err.message === "Technician not found") {
            res.json({
                message : err.message
            })
        }

        res.status(500).json({
            message : err.message
        })
    }
}

export const searchTechnician = async (
    req : Request,
    res : Response
) => {

    try {

        const name = req.query.name as string | undefined;
        const email = req.query.email as string | undefined;
        const phoneNumber = req.query.phoneNumber as string | undefined;

        const result = await findTechnician(name, email, phoneNumber);
        res.status(200).json({
            message : "Searched Technician",
            data : result
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}