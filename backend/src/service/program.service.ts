import {
    findProgramByName,
    findProgramById,
    createProgram,
    getPrograms,
    getProgram,
    getDeletedPrograms,
    deleteProgram,
    updateProgram
} from "../repositories/program.repository.js";

import { Program } from "../entity/Program.js";

export const addProgram = async (programData: Partial<Program>) => {
    const existingProgram = await findProgramByName(programData.programName!);

    if (existingProgram) {
        throw new Error("Program title already exists")
    }

    return await createProgram(programData);
}

export const viewPrograms = async () => {
    return await getPrograms();
}

export const viewProgram = async (id: number) => {
    const program = await getProgram(id);

    if (!program) {
        throw new Error("Program not found")
    }

    return program;
}

export const removeProgram = async (id: number) => {
    const result = await deleteProgram(id);

    if (result.affected === 0) {
        throw new Error("Program not found")
    }

    return result;
}

export const editProgram = async (id: number, programData: Partial<Program>) => {
    const program = await findProgramById(id);

    if (!program) {
        throw new Error("Program not found")
    }

    return await updateProgram(id, programData);
}

export const getRemovedPrograms = async () => {
    return await getDeletedPrograms();
}