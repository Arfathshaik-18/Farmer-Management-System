import AppDataSource from "../config/data-source.js";
import { ProgramFarmer } from "../entity/ProgramFarmer.js";
import { programRepository } from "./program.repository.js";
import { farmerRepository } from "./farmer.repository.js";
import { technicianRepository } from "./technician.repository.js";

export const programFarmerRepository = AppDataSource.getRepository(ProgramFarmer);

export const getProgram = async (program_id: number) => {
    return await programRepository.findOne({
        where: {
            id: program_id
        }
    });
};

export const getFarmer = async (farmer_id: number) => {
    return await farmerRepository.findOne({
        where: {
            id: farmer_id
        }
    });
};

export const getTechnician = async (technician_id: number) => {
    return await technicianRepository.findOne({
        where: {
            id: technician_id
        }
    })
}

export const removeEnrollmentById = async (enrollment_id : number) => {
    return await programFarmerRepository.softDelete(enrollment_id);
}

export const findProgramFarmer = async (
    program_id: number,
    farmer_id: number
) => {

    return await programFarmerRepository.findOne({
        where: {
            program_id,
            farmer_id
        }
    });
};

export const findEnrollmentById = async (id: number) => {
    return await programFarmerRepository.findOne({
        where: {
            id: id
        },
        relations: [
            "program",
            "farmer",
            "technician"
        ]
    });
};

export const getProgramFarmerByIdRepository = async (id : number) => {
    return await programFarmerRepository.findOne({
        where : {id},
        relations : {
            technician : true,
            farmer : true,
            program : true
        }
    })
}

//create enrollment
export const addProgramFarmer = async (
    program_id: number,
    farmer_id: number,
    technician_id: number
) => {

    const programFarmer = programFarmerRepository.create({
        program_id,
        farmer_id,
        technician_id
    });

    programFarmer.enrollmentDate = new Date();

    return await programFarmerRepository.save(programFarmer);
};

//Get all enrollments
export const getAllEnrollments = async () => {
    return await programFarmerRepository.find({
        relations: {
            program: true,
            farmer: true,
            technician: true
        },
        order: {
            createdAt: "DESC"
        }
    })
}

//get my farmers
export const getMyFarmers = async (technician_id : number) => {
    return await programFarmerRepository.find({
        where : {
            technician_id
        },
        relations : {
            farmer : true
        },
        order : {
            createdAt : "DESC"
        }

    })
}

//get my enrollments
export const getEnrollmentsById = async (technician_id: number) => {
    return await programFarmerRepository.find({
        where: {
            technician_id
        },
        relations: {
            farmer : true,
            program: true,
            technician: true
        },
        order : {
            createdAt : "DESC"
        }
    })
}

//GET one enrollment
export const getProgramFarmers = async (
    program_id: number
) => {

    return await programFarmerRepository.find({
        where: {
            program_id
        },
        relations: {
            farmer: true,
            program: true,
            technician: true,
        }
    });
};

export const updateEnrollmentStatus = async (enrollment: ProgramFarmer) => {
    await programFarmerRepository.update(
        enrollment.id,
        { enrollmentStatus: enrollment.enrollmentStatus }
    );
    
    return await programFarmerRepository.findOne({
         where: {
             id: enrollment.id, 
            },
         relations: ["program", "farmer", "technician",], });
}

export const removeFarmer = async (program_id: number, farmer_id: number) => {

    const record = await programFarmerRepository.findOne({
        where: {
            program: { id: program_id },
            farmer: { id: farmer_id }
        }
    })

    if (!record) {
        throw new Error("Farmer is not assigned to Program");
    }

    return await programFarmerRepository.softDelete(record.id);
}