import { Technician } from "../entity/Technician.js";
import AppDataSource from "../config/data-source.js";
import bcrypt from "bcrypt";
import { Like } from "typeorm";

export const technicianRepository = AppDataSource.getRepository(Technician);

export const findTechnicianByEmail = async (email : string) => {
    return await technicianRepository.findOne({
        where : {email}
    })
}

export const findTechnicianByMobile = async (phoneNumber : string) => {
    return await technicianRepository.findOne({
        where : {phoneNumber}
    })
}

export const findTechnicianById = async (id : number) => {
    return await technicianRepository.findOne({
        where : {id}
    })
}

export const createTechnician = async (technicianData:Partial<Technician>) => {

    const technicians = await technicianRepository.find({
        withDeleted : true,
        order : {
            id : "DESC"
        },
        take : 1
    })

    const lastTechnician = technicians[0]

    let technicianId = "T001"

    if (lastTechnician) {
        let number = Number(lastTechnician.technicianId?.slice(1));
        technicianId = "T" + String(number + 1).padStart(3,"0");
    }

    const hashedPassword = await bcrypt.hash(
        technicianData.password!,
        10
    )

    const technician = technicianRepository.create({...technicianData, technicianId, password : hashedPassword})
    return await technicianRepository.save(technician);
}

export const getTechnicians = async () => {
    return await technicianRepository.find({
        withDeleted : false
    });
}

export const getTechnician = async (id : number) => {
    return await technicianRepository.findOneBy({id});
}

export const deleteTechnician = async (id : number) => {
    return await technicianRepository.softDelete({id})
}

export const updateTechnician = async (id : number, technicianData : Partial<Technician>) => {

    return await technicianRepository.update(
        { id },
        technicianData
    )
}

export const searchTechnician = async (name? : string, email? : string, phoneNumber? : string) => {

    const conditions : any [] = [];

    if (name) {
        conditions.push({
            name : Like(`%${name}%`)
        })
    }

    if (email) {
        conditions.push({
            email : Like(`%${email}%`)
        })
    }

    if (phoneNumber) {
        conditions.push({
            phoneNumber : Like(`%${phoneNumber}%`)
        })
    }

    return await technicianRepository.find({
        where : conditions
    })
}