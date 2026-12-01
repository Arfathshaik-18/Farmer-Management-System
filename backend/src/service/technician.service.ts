import { Technician } from "../entity/Technician.js";
import {
    findTechnicianByEmail,
    findTechnicianByMobile,
    findTechnicianById,
    createTechnician,
    getTechnicians,
    getTechnician,
    deleteTechnician,
    updateTechnician,
    searchTechnician
} from "../repositories/technician.repository.js";

export const addTechnician = async (technicianData: Partial<Technician>) => {

    const existingTechnician = await findTechnicianByEmail(technicianData.email!) || await findTechnicianByMobile(technicianData.phoneNumber!);

    if (existingTechnician) {
        throw new Error("Technician already exists");
    }

    return await createTechnician(technicianData);

}

export const viewTechnicians = async () => {
    return await getTechnicians();
}

export const viewTechnician = async (id : number) => {

    const technician = getTechnician(id);

    if (!technician) {
        throw new Error("Technician not found")
    }

    return await technician;
}

export const removeTechnician = async (id : number) => {

    const result = await deleteTechnician(id);

    if (result.affected === 0) {
        throw new Error("Technician not found.")
    }

    return result
}

export const editTechnician = async (id : number, technicianData : Partial<Technician>) => {

    const technician = await findTechnicianById(id);

    if (!technician) {
        throw new Error ("Technician not found")
    }

    const result = await updateTechnician(id,technicianData);
    return result;

}

export const findTechnician = async (name? : string, email? : string, phoneNumber? : string) => {
    return await searchTechnician(name, email, phoneNumber);
}