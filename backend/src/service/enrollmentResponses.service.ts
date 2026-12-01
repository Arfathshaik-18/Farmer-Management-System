import { Technician } from "../entity/Technician.js";
import {
    saveAnswer,
    findEnrollment,
    findAnswer,
    enrollmentAnswerRepository,
    findAnswersByEnrollment,
    findQuestionWithOptions
} from "../repositories/enrollmentResponses.repository.js";
import { FormQuestionType } from "../entity/FormQuestion.js";

const validateAnswer = (
    question: any,
    answer: any
) => {

    // Required validation
    if (
        question.required &&
        (
            answer === undefined ||
            answer === null ||
            answer === "" ||
            (Array.isArray(answer) && answer.length === 0)
        )
    ) {
        throw new Error(
            `Answer is required for question: ${question.question}`
        );
    }

    // Optional question with empty answer
    if (
        answer === undefined ||
        answer === null ||
        answer === ""
    ) {
        return;
    }

    switch (question.questionType) {

        case FormQuestionType.TEXT:

            if (typeof answer !== "string") {
                throw new Error(
                    `Answer for "${question.question}" must be text`
                );
            }

            break;


        case FormQuestionType.NUMBER:

            if (
                typeof answer !== "number" ||
                Number.isNaN(answer)
            ) {
                throw new Error(
                    `Answer for "${question.question}" must be a number`
                );
            }

            break;


        case FormQuestionType.YES_NO:

            if (
                answer !== "Yes" &&
                answer !== "No"
            ) {
                throw new Error(
                    `Answer for "${question.question}" must be Yes or No`
                );
            }

            break;


        case FormQuestionType.SINGLE_SELECT:

            if (typeof answer !== "string") {
                throw new Error(
                    `Answer for "${question.question}" must be a single option`
                );
            }

            const singleOptionExists =
                question.questionOptions.some(
                    (option: any) =>
                        option.option === answer
                );

            if (!singleOptionExists) {
                throw new Error(
                    `Invalid option selected for "${question.question}"`
                );
            }

            break;


        case FormQuestionType.MULTIPLE_SELECT:

            if (!Array.isArray(answer)) {
                throw new Error(
                    `Answer for "${question.question}" must be an array`
                );
            }

            const validOptions =
                question.questionOptions.map(
                    (option: any) => option.option
                );

            const invalidOptions =
                answer.filter(
                    (selectedOption: any) =>
                        !validOptions.includes(selectedOption)
                );

            if (invalidOptions.length > 0) {
                throw new Error(
                    `Invalid option selected for "${question.question}"`
                );
            }

            break;


        case FormQuestionType.DATE:

            if (
                typeof answer !== "string" ||
                Number.isNaN(Date.parse(answer))
            ) {
                throw new Error(
                    `Answer for "${question.question}" must be a valid date`
                );
            }

            break;


        default:

            throw new Error(
                `Unsupported question type`
            );
    }
};

export const createAnswer = async (
    enrollment_id: number,
    technician_id: number,
    answers: {
        question_id: number,
        answer: any
    }[]
) => {
    const enrollment = await findEnrollment(enrollment_id);

    if (!enrollment) {
        throw new Error("Enrollment not found")
    }

    if (enrollment.technician_id !== technician_id) {
        throw new Error("You are not the authorized technician")
    }

    for (const item of answers) {

        const question_id = item.question_id;

        const question = await findQuestionWithOptions(
            question_id
        );

        if (!question) {
            throw new Error(
                `Question with id ${question_id} not found`
            );
        }

        validateAnswer(
            question,
            item.answer
        );

        const existingAnswer = await findAnswer(
            enrollment_id,
            question_id
        );

        if (existingAnswer) {

            existingAnswer.answer = item.answer;

            existingAnswer.technician = {
                id: technician_id
            } as Technician;

            await enrollmentAnswerRepository.save(
                existingAnswer
            );

        } else {

            const newAnswer =
                enrollmentAnswerRepository.create({
                    programFarmer: {
                        id: enrollment_id
                    },

                    formQuestion: {
                        id: question_id
                    },

                    answer: item.answer,

                    technician: {
                        id: technician_id
                    } as Technician
                });

            await saveAnswer(newAnswer);
        }
    }
    return {
        message: "Enrollment responses saved successfully"
    };

}

export const getEnrollmentAnswers = async (
    enrollment_id: number,
    userType: "USER" | "TECHNICIAN",
    userId?: number,
) => {

    // Find enrollment
    const enrollment = await findEnrollment(enrollment_id);

    if (!enrollment) {
        throw new Error("Enrollment not found");
    }

    // Check technician ownership
    if (userType === "TECHNICIAN") {

        if (enrollment.technician_id !== userId) {
            throw new Error(
                "You are not the authorized technician"
            );
        }

    }

    // Get answers
    const answers = await findAnswersByEnrollment(
        enrollment_id
    );

    return answers;
};