import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/axios";

export interface FormTemplate {
    id: number;
    program_id: number;
    name: string;
}

export interface FormQuestion {
    id: number;
    formTemplateId: number;
    question: string;
    required: boolean;
    questionType:
    | "TEXT"
    | "NUMBER"
    | "YES_NO"
    | "SINGLE_SELECT"
    | "MULTIPLE_SELECT"
    | "DATE";
    displayOrder: number;
}

export interface QuestionOption {
    id: number;

    formQuestion?: {
        id: number;
    };
    
    questionId: number;
    option: string;
    displayOrder: number

    childQuestion?: {
        id: number;
        question: string;
        questionType: FormQuestion["questionType"];
    } | null;
}

interface FormTemplateState {
    template: FormTemplate | null;
    questions: FormQuestion[];
    options: Record<number, QuestionOption[]>;
    loading: boolean;
    error: string | null;
}

const initialState: FormTemplateState = {
    template: null,
    questions: [],
    options: {},
    loading: false,
    error: null
}

export const getFormTemplate = createAsyncThunk(

    "formTemplate/getFormTemplate",

    async (program_id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/programs/${program_id}/form-template`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }

)

export const createFormTemplate = createAsyncThunk(

    "formTemplate/createFormTemplate",

    async (data: {
        program_id: number;
        name: string;
    }, { rejectWithValue }) => {

        try {

            const response = await api.post(`/form-templates/${data.program_id}`, { name: data.name });
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

export const updateFormTemplate = createAsyncThunk(

    "formTemplate/updateFormTemplate",

    async (
        data: { id: number; name: string },
        { rejectWithValue }
    ) => {
        try {
            const response = await api.put(
                `/form-templates/${data.id}`,
                {
                    name: data.name,
                }
            );

            return response.data.data;
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getQuestions = createAsyncThunk(

    "formQuestions/getFormQuestions",

    async (formTemplateId: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/form-templates/${formTemplateId}/form-questions`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const createQuestions = createAsyncThunk(

    "formQuestions/createFormQuestions",

    async (
        data: {
            formTemplateId: number;
            question: string;
            questionType: FormQuestion["questionType"];
            required: boolean;
            displayOrder: number;
        },
        { rejectWithValue }) => {

        try {

            const response = await api.post(`/form-questions`, data);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateQuestion = createAsyncThunk(

    "formQuestions/updateFormQuestion",

    async (
        data: {
            id: number;
            question: string;
            questionType: FormQuestion["questionType"];
            required: boolean;
            displayOrder: number;
        },
        { rejectWithValue }
    ) => {

        try {

            const response = await api.put(`/form-questions/${data.id}`,
                {
                    question: data.question,
                    questionType: data.questionType,
                    required: data.required,
                    displayOrder: data.displayOrder,
                }
            );
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const deleteQuestion = createAsyncThunk(

    "formQuestion/deleteFormQuestion",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.delete(`/form-questions/${id}`)
            return id;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const createOption = createAsyncThunk(
    "formTemplate/createOption",

    async (
        data: {
            questionId: number;
            option: string;
            displayOrder: number;
        },
        { rejectWithValue }
    ) => {
        try {
            const response = await api.post(
                `/questions/${data.questionId}/options`,
                data
            );

            return {
                questionId: data.questionId,
                option: response.data.data,
            };

        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to create option"
            );
        }
    }
);

export const getOptions = createAsyncThunk(
    "options/getOptions",

    async (questionId: number, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/questions/${questionId}/options`
            );

            console.log(
                "GET OPTIONS RESPONSE:",
                questionId,
                response.data
            );

            return {
                questionId: questionId,
                options: response.data.data
            };

        } catch (err: any) {
            console.error(
                "GET OPTIONS ERROR:",
                err.response?.data || err
            );

            return rejectWithValue(
                err.response?.data?.message ||
                "Failed to fetch options"
            );
        }
    }
);

export const deleteOption = createAsyncThunk(
    "formTemplate/deleteOption",
    async (id: number, { rejectWithValue }) => {
        try {
            const response = await api.delete(
                `/question-options/${id}`
            );

            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to delete option"
            );
        }
    }
);

export const updateOption = createAsyncThunk(
    "formTemplate/updateOption",
    async (
        data: {
            id: number;
            option: string;
            displayOrder: number;
        },
        { rejectWithValue }
    ) => {
        try {
            const response = await api.put(
                `/question-options/${data.id}`,
                {
                    option: data.option,
                    displayOrder: data.displayOrder,
                }
            );

            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to update option"
            );
        }
    }
);

export const assignChildQuestion = createAsyncThunk(
    "formTemplate/assignChildQuestion",

    async (
        data: {
            optionId: number;
            childQuestionId: number | null;
        },
        { rejectWithValue }
    ) => {
        try {
            const response = await api.patch(
                `/question-options/${data.optionId}/child-question`,
                {
                    childQuestionId: data.childQuestionId
                }
            );

            return response.data.data;

        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to assign child question"
            );
        }
    }
);

const formTemplateSlice = createSlice({

    name: "formTemplate",

    initialState,

    reducers: {
        clearFormTemplate: (state) => {
            state.template = null;
            state.questions = [];
            state.options = {};
            state.loading = false;
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        builder.addCase(getFormTemplate.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getFormTemplate.fulfilled, (state, action) => {
            state.loading = false;
            state.template = action.payload;
        })

        builder.addCase(getFormTemplate.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(createFormTemplate.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(createFormTemplate.fulfilled, (state, action) => {
            state.loading = false;
            state.template = action.payload;
        })

        builder.addCase(createFormTemplate.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateFormTemplate.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateFormTemplate.fulfilled, (state, action) => {
            state.loading = false;
            state.template = action.payload;
        })

        builder.addCase(updateFormTemplate.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getQuestions.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getQuestions.fulfilled, (state, action) => {
            state.loading = false;
            state.questions = action.payload;
        })

        builder.addCase(getQuestions.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(createQuestions.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(createQuestions.fulfilled, (state, action) => {
            state.loading = false;
            state.questions.push(action.payload);
        })

        builder.addCase(createQuestions.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateQuestion.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateQuestion.fulfilled, (state, action) => {
            state.loading = false;

            const index = state.questions.findIndex(
                (q) => q.id === action.payload.id
            )

            if (index !== -1) {
                state.questions[index] = action.payload
            }

        })

        builder.addCase(updateQuestion.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteQuestion.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteQuestion.fulfilled, (state, action) => {
            state.loading = false;

            state.questions =
                state.questions.filter(
                    (q) => q.id !== action.payload
                );

            delete state.options[action.payload];
        })

        builder.addCase(deleteQuestion.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(createOption.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(
            createOption.fulfilled,
            (state, action) => {

                state.loading = false;

                const { questionId, option } = action.payload;

                if (!state.options[questionId]) {
                    state.options[questionId] = [];
                }

                state.options[questionId].push(option);
            }
        );

        builder.addCase(createOption.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getOptions.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(
            getOptions.fulfilled,
            (state, action) => {

                state.loading = false;

                state.options[action.payload.questionId] =
                    action.payload.options;
            }
        );

        builder.addCase(getOptions.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteOption.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(
            deleteOption.fulfilled,
            (state, action) => {
                state.loading = false;
                const { id, questionId } =
                    action.payload;

                if (state.options[questionId]) {
                    state.options[questionId] =
                        state.options[
                            questionId
                        ].filter(
                            (option) => option.id !== id
                        );
                }
            }
        );

        builder.addCase(deleteOption.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateOption.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(
            updateOption.fulfilled,
            (state, action) => {
                state.loading = false;
                const updatedOption = action.payload;

                const questionId =
                    updatedOption.questionId;

                if (state.options[questionId]) {
                    const index =
                        state.options[questionId].findIndex(
                            (option) =>
                                option.id === updatedOption.id
                        );

                    if (index !== -1) {
                        state.options[questionId][index] =
                            updatedOption;
                    }
                }
            }
        )

        builder.addCase(updateOption.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(assignChildQuestion.pending, (state) => {
            state.loading = true;
        });

        builder.addCase(
            assignChildQuestion.fulfilled,
            (state, action) => {

                state.loading = false;

                const updatedOption = action.payload;

                const questionId =
                    updatedOption.formQuestion?.id ??
                    updatedOption.questionId;

                if (!questionId) {
                    return;
                }

                if (state.options[questionId]) {

                    const index =
                        state.options[questionId].findIndex(
                            (option) =>
                                option.id === updatedOption.id
                        );

                    if (index !== -1) {
                        state.options[questionId][index] =
                            updatedOption;
                    }
                }
            }
        );

        builder.addCase(
            assignChildQuestion.rejected,
            (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            }
        );

    }
})

export const clearFormTemplate = formTemplateSlice.actions;

export default formTemplateSlice.reducer;