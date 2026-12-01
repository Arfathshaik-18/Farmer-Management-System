import { IsNull, Not } from "typeorm";
import AppDataSource from "../config/data-source.js";
import { Program } from "../entity/Program.js";
import { userRepository } from "./user.repository.js";

export const programRepository = AppDataSource.getRepository(Program);

export const findProgramByName = async (programName: string) => {
    return await programRepository.findOne({
        where: { programName }
    })
}

export const findProgramById = async (id: number) => {
    return await programRepository.findOne({
        where: { id }
    });
}

export const createProgram = async (programData: Partial<Program>) => {

    if (new Date(programData.startDate) >= new Date(programData.endDate)) {
        throw new Error("Start date must be before end date")
    }

    const user = await userRepository.findOne({
        where: {
            id: programData.createdBy
        }
    });

    if (!user) {
        throw new Error("User not found");
    }

    
    const program = programRepository.create({
        ...programData,
        createdBy: user
    });

    return await programRepository.save(program);
}

export const getPrograms = async () => {
    return await programRepository.find({
        relations : {
            createdBy : true
        }
    });
}

export const getProgram = async (id: number) => {
    return await programRepository.findOneBy({ id });
}

export const deleteProgram = async (id: number) => {
    return programRepository.delete({ id });
}

export const updateProgram = async (id: number, programData: Partial<Program>) => {
    return await programRepository.update(
        { id },
        programData
    )
}

export const getDeletedPrograms = async () => {
    return await programRepository.find({
        withDeleted: true,
        where: {
            deletedAt: Not(IsNull())
        }
    })
}