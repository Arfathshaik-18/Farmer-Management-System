import AppDataSource from "../config/data-source.js";
import { QuestionOption } from "../entity/QuestionOption.js";
import { formQuestionRepository } from "./formQuestions.repository.js";

export const questionOptionRepository = AppDataSource.getRepository(QuestionOption);

export const findQuestionById = async (question_id: number) => {
    return await formQuestionRepository.findOne({
        where: {
            id: question_id
        }
    })
}

export const createOption = async (question_id: number, option: string, displayOrder: number) => {

    const questionOption = questionOptionRepository.create({
        formQuestion: { id: question_id },
        option,
        displayOrder
    })

    return await questionOptionRepository.save(questionOption);
}

export const getOptions = async (question_id: number) => {
    return await questionOptionRepository.find({
        where: {
            formQuestion: {
                id: question_id
            }
        },
        relations: [
            "childQuestion"
        ],
        order: {
            displayOrder: "ASC"
        }
    })
}

export const updateOption = async (id: number, option: string, displayOrder: number) => {

    const questionOption = await questionOptionRepository.findOne({
        where: { id }
    })

    if (!questionOption) {
        throw new Error("Question option not found")
    }

    questionOption.option = option;
    questionOption.displayOrder = displayOrder;

    return await questionOptionRepository.save(questionOption);
}

export const deleteOption = async (id: number) => {

    const questionOption = await questionOptionRepository.findOne({
        where: { id }
    })

    if (!questionOption) {
        throw new Error("Question option not found")
    }

    return await questionOptionRepository.softDelete(id);
}

export const findOptionWithQuestions = async (
    optionId: number
) => {
    return await questionOptionRepository.findOne({
        where: {
            id: optionId
        },
        relations: [
            "formQuestion",
            "formQuestion.formTemplate",
            "childQuestion",
            "childQuestion.formTemplate"
        ]
    });
};


// Find question and its FormTemplate
export const findQuestionWithTemplate = async (
    questionId: number
) => {
    return await formQuestionRepository.findOne({
        where: {
            id: questionId
        },
        relations: [
            "formTemplate"
        ]
    });
};


// Find the option that made this question a child
export const findParentOptionOfQuestion = async (
    questionId: number
) => {
    return await questionOptionRepository.findOne({
        where: {
            childQuestion: {
                id: questionId
            }
        },
        relations: [
            "formQuestion",
            "formQuestion.formTemplate"
        ]
    });
};


// Save updated option
export const saveOption = async (
    questionOption: QuestionOption
) => {
    return await questionOptionRepository.save(
        questionOption
    );
};