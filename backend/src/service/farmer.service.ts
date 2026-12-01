import { 
    findFarmerByMobileNumber, 
    findFarmerById,
    createFarmer, 
    getFarmers, 
    getFarmer, 
    deleteFarmer, 
    searchFarmer, 
    updateFarmer, 
    getDeletedFarmers,
    updateStatus 
} from "../repositories/farmer.repository.js";

import { Farmer, FarmerStatus } from "../entity/Farmer.js";

export const addFarmer = async (farmerData : Partial<Farmer>) => {
    const existingFarmer = await findFarmerByMobileNumber(farmerData.mobileNumber!);

    if (existingFarmer) {
        throw new Error("Farmer already exists")
    } 

    return await createFarmer(farmerData)
}

export const viewFarmers = async () => {
    return await getFarmers();
}

export const viewFarmer = async (id : number) => {
    const farmer = getFarmer(id);

    if (!farmer) {
        throw new Error("Farmer not found")
    }

    return await farmer;
}

export const removeFarmer = async (id : number) => {
    const result = await deleteFarmer(id);

    if (result.affected === 0) {
        throw new Error("Farmer not found")
    }

    return result;
}

export const editFarmer = async (id : number, farmerData : Partial<Farmer>) => {
    const farmer = await findFarmerById(id)

    if (!farmer) {
        throw new Error("Farmer not found")
    }

    const result = await updateFarmer(id,farmerData);
    return result;
}

export const filterFarmer = async (name?:string, mobile?:string) => {
    return await searchFarmer(name,mobile);
}

export const getRemovedFarmers = async() => {
    return await getDeletedFarmers();
}

export const setStatus = async (id : number, status : FarmerStatus) => {
    return await updateStatus(id, status);
}