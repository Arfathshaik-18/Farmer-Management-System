import { Request, Response } from "express";

import { 
    addFarmer, 
    viewFarmers, 
    viewFarmer, 
    removeFarmer, 
    editFarmer, 
    filterFarmer, 
    getRemovedFarmers ,
    setStatus
} from "../service/farmer.service.js";

export const createFarmer = async (
    req : Request,
    res : Response
) => {
    try {
        const farmer = await addFarmer(req.body);
        res.status(200).json({
            message : "Farmer created successfully",
            data : farmer
        })
    } catch (err: any) {
    console.log(err);

    if (err.code === "23505") {
        return res.status(409).json({
            message: "Farmer already exists"
        });
    }

    return res.status(500).json({
        message: "Failed to create Farmer"
    });
}
}

export const getFarmers = async (
    req : Request,
    res : Response
) => {
    try {
        const farmers = await viewFarmers();
        res.status(200).json({
            message : "All Farmers Details",
            data : farmers
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const getFarmer = async(
    req : Request,
    res : Response
) => {
    try {
        const id = Number(req.params.id);
        const farmer = await viewFarmer(id);
        res.status(200).json({
            message:"Farmer Details",
            data:farmer
        })

    } catch (err:any) {
        if (err.message === "Farmer not found") {
            res.status(404).json({
                message : err.message
            })
        }
        res.status(500).json({
            message : err.message
        })
    }
}

export const deleteFarmer = async(
    req : Request,
    res : Response
) => {
    try {
        const id = Number(req.params.id);
        const farmer = await removeFarmer(id);
        res.status(200).json({
            message: "Farmer deleted successfully!",
            data:farmer
        })

    } catch (err:any) {
        if (err.message === "Farmer not found") {
            res.status(404).json({
                message : err.message
            })
        }
        res.status(500).json({
            message : err.message
        })
    }
}

export const updateFarmer = async (
    req : Request,
    res : Response
) => {
    try {
        const id = Number(req.params.id);
        const result = await editFarmer(id, req.body);
        res.status(200).json({
            message : "Farmer updated successfully!",
            data : result
        })

    } catch (err:any) {
        if (err.message === "Farmer not found") {
            res.status(404).json({
                message : err.message
            })
        }
        res.status(500).json({
            message : err.message
        })
    }
}

export const searchFarmer = async (
    req : Request,
    res : Response
) => {
    try {
        const name = req.query.name as string | undefined;
        const mobile = req.query.mobile as string | undefined;
        const result = await filterFarmer(name, mobile);
        res.status(200).json({
            message : "Searched Results",
            data : result
        })

    } catch (err:any) {
        res.status(500).json({
            message : err.message
        })
    } 
}


export const getDeletedFarmers = async (
    req : Request,
    res : Response
) => {
    try {
        const result = await getRemovedFarmers()
        res.status(200).json({
            message : "Deleted Farmers List",
            data : result
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const updateStatus = async (
    req : Request,
    res : Response
) => {
    try {

        const id = Number(req.body.id);
        const {status} = req.body;

        const farmer = await setStatus(id, status);

        res.status(200).json({
            success : true,
            data : farmer
        });

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}