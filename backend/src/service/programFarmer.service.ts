import { EnrollmentStatus } from "../entity/ProgramFarmer.js";
import { getProgram, getFarmer, removeEnrollmentById, findEnrollmentById } from "../repositories/programFarmer.repository.js";

import {
    addProgramFarmer,
    findProgramFarmer,
    getProgramFarmers,
    getAllEnrollments,
    updateEnrollmentStatus,
    getMyFarmers,
    getProgramFarmerByIdRepository,
    getEnrollmentsById
} from "../repositories/programFarmer.repository.js"
import { getTechnician } from "../repositories/technician.repository.js";


export const createProgramFarmer = async (
    program_id: number,
    farmer_id: number,
    technician_id: number
) => {

    // Check program
    const program = await getProgram(program_id);

    if (!program) {
        throw new Error("Program not found");
    }

    if (program.status !== "Active") {
        throw new Error("Program is inactive")
    }

    // Check farmer
    const farmer = await getFarmer(farmer_id);

    if (!farmer) {
        throw new Error("Farmer not found");
    }

    if (farmer.status !== "Active") {
        throw new Error("Farmer is inactive")
    }

    // Check Technician
    const technician = await getTechnician(technician_id);

    if (!technician) {
        throw new Error("Technician not found")
    }

    if (technician.status !== "Active") {
        throw new Error("Technician is inactive")
    }

    // Check duplicate enrollment
    const existing = await findProgramFarmer(
        program_id,
        farmer_id,
    );

    if (existing) {
        throw new Error(
            "Farmer is already enrolled in this program"
        );
    }

    // Add farmer to program
    return await addProgramFarmer(
        program_id,
        farmer_id,
        technician_id
    );
};

export const getEnrollments = async () => {
    return await getAllEnrollments();
}

export const getMyEnrollments = async (
    id: number,
    userId: number,
    userType: "TECHNICIAN" | "USER"
) => {

    const enrollment = await getProgramFarmerByIdRepository(id);

    if (!enrollment) {
        throw new Error("Enrollment Not Found")
    }

    if (userType === "TECHNICIAN") {

        if (enrollment.technician_id !== userId) {
            throw new Error("Access Denied")
        }
    }

    return enrollment;
}

export const viewMyEnrollmentsById = async (technician_id: number) => {

    const technician = await getTechnician(technician_id);

    if (!technician) {
        throw new Error("Technician not found")
    }

    const enrollments = await getEnrollmentsById(technician_id);

    return enrollments;
}

export const viewMyFarmers = async (technician_id: number) => {

    const technician = await getTechnician(technician_id);

    if (!technician) {
        throw new Error("Technician not found")
    }

    const enrollments = await getMyFarmers(technician_id);

    const uniqueFarmers = Array.from(
        new Map(
            enrollments.map((enrollment) => [
                enrollment.farmer.id,
                enrollment.farmer
            ])
        ).values()
    );

    return uniqueFarmers;
}

export const getFarmersByProgram = async (
    program_id: number
) => {

    const program = await getProgram(program_id);

    if (!program) {
        throw new Error("Program not found");
    }

    return await getProgramFarmers(program_id);
};

export const updateStatus = async (
    id: number,
    enrollmentStatus: EnrollmentStatus,
    userId: number,
    userType: "TECHNICIAN" | "USER"
) => {

    const enrollment = await getProgramFarmerByIdRepository(id);

    if (!enrollment) {
        throw new Error("Enrollment not found")
    }

    if (
        userType === "TECHNICIAN" &&
        enrollment.technician_id !== userId
    ) {
        throw new Error("ACCESS_DENIED");
    }

    enrollment.enrollmentStatus = enrollmentStatus;

    return await updateEnrollmentStatus(enrollment);
}

export const deleteFarmer = async (program_id: number, farmer_id: number, userId: number, userType: "TECHNICIAN" | "USER") => {
     const enrollment = await findProgramFarmer(program_id, farmer_id);

     if (!enrollment) {
        throw new Error("Enrollment not found")
     }

     if (userType === "TECHNICIAN") {

        if (enrollment.technician_id !== userId) {
            throw new Error("ACCESS_DENIED");
        }
    }

    // Only after ownership check
    await removeEnrollmentById(enrollment.id);

    return enrollment;
}
