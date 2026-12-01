import { createOption, findQuestionById, getOptions, saveOption, updateOption, findQuestionWithTemplate, findParentOptionOfQuestion, findOptionWithQuestions, deleteOption } from "../repositories/questionOption.repository.js";

export const postOption = async (question_id: number, option: string, displayOrder: number) => {

    const question = await findQuestionById(question_id);

    if (!question) {
        throw new Error("Question not found")
    }

    console.log("question:", question);

    if (
        question.questionType !== "YES_NO" &&
        question.questionType !== "SINGLE_SELECT" &&
        question.questionType !== "MULTIPLE_SELECT"
    ) {
        throw new Error(
            "Options are allowed only for Yes/No, Single Select or Multiple Select questions"
        );
    }

    return await createOption(
        question_id,
        option,
        displayOrder
    )

}

export const viewOptions = async (question_id: number) => {
    return await getOptions(question_id);
}

export const editQuestionOption = async (id: number, option: string, displayOrder: number) => {

    if (!option?.trim()) {
        throw new Error("Option cant be empty")
    }

    if (displayOrder === undefined || displayOrder < 1) {
        throw new Error("Display order must greter than 0")
    }

    return await updateOption(id, option, displayOrder);
}

export const removeQuestionOption = async (id: number) => {

    if (!id || id < 1) {
        throw new Error("Invalid question option Id")
    }

    return await deleteOption(id);

}

const getQuestionDepth = async (
    questionId: number
): Promise<number> => {

    let depth = 1;
    let currentQuestionId = questionId;

    const visited = new Set<number>();

    while (true) {

        // Prevent infinite loop
        if (visited.has(currentQuestionId)) {
            throw new Error(
                "Circular question dependency detected"
            );
        }

        visited.add(currentQuestionId);

        const parentOption =
            await findParentOptionOfQuestion(
                currentQuestionId
            );

        // No parent means this is a root question
        if (!parentOption) {
            break;
        }

        depth++;

        currentQuestionId =
            parentOption.formQuestion.id;

        // We only care about maximum 5 levels
        if (depth > 5) {
            throw new Error(
                "Conditional questions can have a maximum depth of 5 levels"
            )
        }
    }

    return depth;
};

export const assignChildQuestion = async (
    optionId: number,
    childQuestionId: number
) => {

    if (!optionId || optionId < 1) {
        throw new Error(
            "Invalid option id"
        );
    }

    if (!childQuestionId || childQuestionId < 1) {
        throw new Error(
            "Invalid child question id"
        );
    }

    const option =
        await findOptionWithQuestions(optionId);

    if (!option) {
        throw new Error(
            "Question option not found"
        );
    }

    const childQuestion =
        await findQuestionWithTemplate(
            childQuestionId
        );

    if (!childQuestion) {
        throw new Error(
            "Child question not found"
        );
    }

    const parentQuestion =
        option.formQuestion;

    if (
        parentQuestion.id ===
        childQuestion.id
    ) {
        throw new Error(
            "A question cannot be its own child"
        );
    }

    if (
        parentQuestion.formTemplate?.id !==
        childQuestion.formTemplate?.id
    ) {
        throw new Error(
            "Parent and child questions must belong to the same form template"
        );
    }

    if (
        parentQuestion.questionType !== "YES_NO" &&
        parentQuestion.questionType !== "SINGLE_SELECT" &&
        parentQuestion.questionType !== "MULTIPLE_SELECT"
    ) {
        throw new Error(
            "Conditional questions are allowed only for Yes/No, Single Select or Multiple Select questions"
        );
    }

    let currentQuestionId =
        parentQuestion.id;

    const visited = new Set<number>();

    while (true) {

        if (visited.has(currentQuestionId)) {
            throw new Error(
                "Circular question dependency detected"
            );
        }

        visited.add(currentQuestionId);

        const parentOption =
            await findParentOptionOfQuestion(
                currentQuestionId
            );

        if (!parentOption) {
            break;
        }

        currentQuestionId =
            parentOption.formQuestion.id;

        if (
            currentQuestionId ===
            childQuestion.id
        ) {
            throw new Error(
                "Circular question dependency detected"
            );
        }
    }

    const parentDepth =
        await getQuestionDepth(
            parentQuestion.id
        );

    const childDepth =
        parentDepth + 1;

    if (childDepth > 5) {
        throw new Error(
            "Conditional questions can have a maximum depth of 5 levels"
        );
    }

    option.childQuestion = childQuestion;

    return await saveOption(option);
};