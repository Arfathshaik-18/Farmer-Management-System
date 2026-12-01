import AppDataSource from "../config/data-source.js";
import { FormQuestion } from "../entity/FormQuestion.js";
import { FormTemplate } from "../entity/FormTemplate.js";
import { createFormQuestion, formQuestionRepository, getFormQuestions, updateFormQuestion, deleteFormQuestion } from "../repositories/formQuestions.repository.js";

export const addFormQuestion = async (
    formTemplateId: number,
    question: string,
    questionType: string,
    required: boolean,
    displayOrder: number
) => {

    const formTemplateRepository =
        AppDataSource.getRepository(FormTemplate);

    const formTemplate = await formTemplateRepository.findOne({
        where: {
            id: formTemplateId
        }
    });

    if (!formTemplate) {
        throw new Error("Form template not found");
    }

    const newQuestion = await createFormQuestion({
        formTemplate,
        question,
        questionType: questionType as any,
        required,
        displayOrder
    });

    return newQuestion;
};

export const viewFormQuestions = async (formTemplateId : number) => {
    return await getFormQuestions(formTemplateId)
}

export const editFormQuestion = async (id : number, data: Partial<FormQuestion>) => {

    const existingQuestion = await formQuestionRepository.findOne({
        where : {id}
    })

    if (!existingQuestion) {
        throw new Error("Question not Found")
    }

    return await updateFormQuestion(id, data)
}

export const removeFormQuestion = async (id : number) => {

    const existingQuestion = await formQuestionRepository.findOne({
        where : {id}
    })

    if (!existingQuestion) {
        throw new Error("Question not found")
    }

    return await deleteFormQuestion(id);
}