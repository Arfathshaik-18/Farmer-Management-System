import AppDataSource from "../config/data-source.js";
import { FormTemplate } from "../entity/FormTemplate.js";
import { programRepository } from "./program.repository.js";

export const formTemplateRepository = AppDataSource.getRepository(FormTemplate);

export const findProgramById = async (program_id : number) => {
    return programRepository.findOne({
        where : {
            id : program_id
        }
    })
}

export const findTemplateById = async (program_id : number) => {
    return formTemplateRepository.findOne({
        where : {
            program_id : program_id
        }
    })
}

export const createFormTemplate = async (name : string, program_id : number) => {

    const formTemplate = formTemplateRepository.create({
        name,
        program_id
    })

    return await formTemplateRepository.save(formTemplate);
}

export const getFormTemplate = async (program_id : number) => {

    return await formTemplateRepository.findOne({
        where : {program_id}
    })

}

export const findTemplateByFormTemplateId = async (id : number) => {
    return await formTemplateRepository.findOne({
        where : {id}
    })
}

export const saveFormTemplate = async (formTemplate : FormTemplate) => {
    return await formTemplateRepository.save(formTemplate);
}