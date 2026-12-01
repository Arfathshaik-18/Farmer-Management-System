import AppDataSource from "../config/data-source.js";
import { EnrollmentAnswer } from "../entity/EnrollmentAnswer.js";
import { formQuestionRepository } from "./formQuestions.repository.js";
import { programFarmerRepository } from "./programFarmer.repository.js";

export const enrollmentAnswerRepository = AppDataSource.getRepository(EnrollmentAnswer);

export const findAnswer = async (
    enrollment_id: number,
    question_id: number
) => {
    return await enrollmentAnswerRepository.findOne({
        where: {
            programFarmer: {
                id: enrollment_id
            },
            formQuestion: {
                id: question_id
            }
        }
    })
}

export const findEnrollment = async (enrollment_id: number) => {
    return await programFarmerRepository.findOne({
        where: {
            id: enrollment_id
        }
    })
}

export const saveAnswer = async (answerData: Partial<EnrollmentAnswer>) => {

    const answer = enrollmentAnswerRepository.create(answerData);
    return await enrollmentAnswerRepository.save(answer);

}

export const findAnswersByEnrollment = async (
    enrollment_id: number
) => {

    return await enrollmentAnswerRepository.find({
        where: {
            programFarmer: {
                id: enrollment_id
            }
        },
        relations: [
            "formQuestion",
            "technician",
            "programFarmer",
            "programFarmer.farmer",
            "programFarmer.program",
            "formQuestion.questionOptions"
        ],
        order: {
            id: "ASC"
        }
    });
};

export const findQuestionWithOptions = async (question_id: number) => {
    return await formQuestionRepository.findOne({
        where: {
            id: question_id
        },
        relations: [
            "questionOptions",
            "formTemplate",
            "formTemplate.program"
        ]
    })
}