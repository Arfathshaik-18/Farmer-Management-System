import { Request, Response } from "express";
import { createProgramFarmer, getFarmersByProgram, getEnrollments, updateStatus, deleteFarmer, viewMyEnrollmentsById, viewMyFarmers, getMyEnrollments } from "../service/programFarmer.service.js";

export const addFarmerToProgram = async (
    req: Request,
    res: Response
) => {
    try {

        const programId = Number(req.body.programId);
        const farmerId = Number(req.body.farmerId);

        if (
            Number.isNaN(programId) ||
            Number.isNaN(farmerId)
        ) {
            return res.status(400).json({
                message: "program_id and farmer_id must be valid numbers"
            });
        }

        const technicianId = Number(req.user?.id);

        const result = await createProgramFarmer(
            programId,
            farmerId,
            technicianId
        );

        return res.status(201).json({
            message: "Farmer added to program successfully!",
            data: result
        });

    } catch (err: any) {

        if (err.message === "Program not found") {
            return res.status(404).json({
                message: err.message
            });
        }

        if (err.message === "Farmer not found") {
            return res.status(404).json({
                message: err.message
            });
        }

        if (
            err.message ===
            "Farmer is already enrolled in this program"
        ) {
            return res.status(409).json({
                message: err.message
            });
        }

        return res.status(500).json({
            message: err.message
        });
    }
};

export const viewMyEnrollments = async (
    req: Request,
    res: Response
) => {

    try {

        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(404).json({
                message: "Invalid enrollment id"
            })
        }

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const enrollment = await getMyEnrollments(
            id,
            req.user.id,
            req.user.type
        )

        res.status(200).json({
            success: true,
            data: enrollment
        })

    } catch (err: any) {
        if (err.message === "ACCESS_DENIED") {
            return res.status(403).json({
                success: false, message: "You are not allowed to access this enrollment"
            });
        }

        if (err.message === "ENROLLMENT_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

export const getAllEnrollments = async (
    req: Request,
    res: Response
) => {
    try {

        const enrollments = await getEnrollments();

        res.status(200).json({
            message: "All Enrollments",
            data: enrollments
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getMyFarmers = async (
    req: Request,
    res: Response
) => {
    try {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const technician_id = req.user.id

        console.log("Technician ID:", technician_id);

        if (Number.isNaN(technician_id)) {
            return res.status(404).json({
                message: "Invalid Technician Id"
            })
        }

        const response = await viewMyFarmers(technician_id);

        console.log("My Farmers:", response);

        return res.status(200).json({
            message: "My Farmers",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getEnrollmentsById = async (
    req: Request,
    res: Response
) => {
    try {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const technician_id = req.user.id

        if (Number.isNaN(technician_id)) {
            return res.status(404).json({
                message: "Invalid Technician Id"
            })
        }

        const response = await viewMyEnrollmentsById(technician_id);

        return res.status(200).json({
            message: "My Enrollments",
            data: response
        })

    } catch (err: any) {

        if (err.message === "Program not found") {

            return res.status(404).json({
                message: err.message
            });

        }

        return res.status(500).json({
            message: err.message
        });
    }
}

export const getProgramFarmersController = async (
    req: Request,
    res: Response
) => {

    try {

        const program_id = Number(req.params.programId);


        if (Number.isNaN(program_id)) {

            return res.status(400).json({
                message: "Invalid program ID"
            });

        }


        const result = await getFarmersByProgram(
            program_id
        );


        return res.status(200).json({
            message: "Program farmers fetched successfully",
            data: result
        });

    } catch (err: any) {

        if (err.message === "Program not found") {

            return res.status(404).json({
                message: err.message
            });

        }


        return res.status(500).json({
            message: err.message
        });
    }
};

export const updateEnrollmentStatus = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);
        const { enrollmentStatus } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enrollment id"
            });
        }

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        if (!enrollmentStatus) {
            res.status(400).json({
                success: false,
                message: "Enrollment status is required"
            })
        }

        const enrollment = await updateStatus(
            id,
            enrollmentStatus,
            req.user.id,
            req.user.type
        )

        return res.status(200).json({
            success: true,
            message: "Enrollment status updated successfully",
            data: enrollment
        });

    } catch (err: any) {

        if (err.message === "ENROLLMENT_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        if (err.message === "ACCESS_DENIED") {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to modify this enrollment"
            });
        }

        res.status(500).json({
            message: err.message
        })
    }
}

export const removeFarmer = async (
    req: Request,
    res: Response
) => {
    try {
        const program_id = Number(req.params.program_id);
        const farmer_id = Number(req.params.farmer_id);

        if (isNaN(program_id) || isNaN(farmer_id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid program or farmer id"
            });
        }

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const farmer = await deleteFarmer(program_id, farmer_id, req.user.id, req.user.type);
        res.status(200).json({
            message: "Farmer removed from the program",
            data: farmer
        })

    } catch (err: any) {

        if (err.message === "ENROLLMENT_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        if (err.message === "ACCESS_DENIED") {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to delete this enrollment"
            });
        }

        if (err.message === "Farmer not Found") {
            res.status(404).json({
                message: err.message
            })
        }
        res.status(500).json({
            message: err.message
        })
    }
}