import { IsNull, ILike, Not } from "typeorm";
import AppDataSource from "../config/data-source.js";
import { Farmer, FarmerStatus } from "../entity/Farmer.js";

export const farmerRepository = AppDataSource.getRepository(Farmer);

export const findFarmerByMobileNumber = async (mobileNumber: string) => {
    return await farmerRepository.findOne({
        where: { mobileNumber }
    })
}


export const findFarmerById = async (id: number) => {
    return await farmerRepository.findOne({
        where: { id }
    })
}

export const createFarmer = async (farmerData: Partial<Farmer>) => {

    const farmers = await farmerRepository.find({
        withDeleted : true,
        order: {
            id: "DESC"
        },
        take : 1
    });

    const lastFarmer = farmers[0];

    let farmerId = "F001";

    if (lastFarmer) {
        const number = Number(lastFarmer.farmerId?.slice(1));
        farmerId = "F" + String(number + 1).padStart(3, "0");
    }
    
    const farmer =  farmerRepository.create({ ...farmerData, farmerId });
    return await farmerRepository.save(farmer);
}

export const getFarmers = async () => {
    return await farmerRepository.find();
}

export const getFarmer = async (id: number) => {
    return await farmerRepository.findOneBy({ id })
}

export const deleteFarmer = async (id: number) => {
    return await farmerRepository.softDelete({ id });
}

export const updateFarmer = async (id: number, farmerData: Partial<Farmer>) => {
    return await farmerRepository.update(
        { id },
        farmerData
    )
}

export const getDeletedFarmers = async () => {
    return await farmerRepository.find({
        withDeleted: true,
        where: {
            deletedAt: Not(IsNull())
        }
    })
}

export const searchFarmer = async (name?: string, mobile?: string) => {

    const conditions: any[] = [];

    if (name) {
        conditions.push({
            fullName: ILike(`%${name}%`)
        })
    }

    if (mobile) {
        conditions.push({
            mobileNumber: ILike(`%${mobile}%`)
        })
    }

    return await farmerRepository.find({
        where: conditions
    });

}

export const updateStatus = async (id : number, status : FarmerStatus) => {

    const farmer = await findFarmerById(id);

    if (!farmer) {
        throw new Error ("Farmer not Found")
    }

    if (!Object.values(FarmerStatus).includes(status)) {
        throw new Error ("Invalid farmer Status")
    }

    farmer.status = status;

    return await farmerRepository.save(farmer);
}
