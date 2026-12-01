import AppDataSource from "../config/data-source.js";
import { FormQuestion } from "../entity/FormQuestion.js";

export const formQuestionRepository = AppDataSource.getRepository(FormQuestion);

export const createFormQuestion = async (formQuestion : Partial<FormQuestion>) => {

    const question = formQuestionRepository.create(formQuestion);
    return await formQuestionRepository.save(question);

}

export const getFormQuestions = async (formTemplateId : number) => {
    return await formQuestionRepository.find({
        where : {
            formTemplate : {
                id : formTemplateId
            }
        },
        order : {
            displayOrder : "ASC"
        }
    });
}

export const updateFormQuestion = async (id : number, data: Partial<FormQuestion>) => {

    await formQuestionRepository.update(id, data);

    return await formQuestionRepository.findOne({
        where : {
            id
        }
    })
}

export const deleteFormQuestion = async (id : number) => {
    return await formQuestionRepository.softDelete({id})
}