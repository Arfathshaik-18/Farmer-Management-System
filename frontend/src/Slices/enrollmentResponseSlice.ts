import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/axios";

export interface EnrollmentResponse {
    id: number;
    answer: any;
    programFarmer: {
        id: number;
    };
    formQuestion: {
        id: number;
        question: string;
        questionType:
        | "TEXT"
        | "NUMBER"
        | "YES_NO"
        | "SINGLE_SELECT"
        | "MULTIPLE_SELECT"
        | "DATE"
    };
    technician?: {
        id: number;
    };
    user?: { id: number; name: string; email: string; role: string; };
}

interface SaveAnswer {
    question_id: number;
    answer: any;
}

interface EnrollmentResponseState {
    responses: EnrollmentResponse[];
    loading: boolean;
    error: string | null;
}

const initialState: EnrollmentResponseState = {
    responses: [],
    loading: false,
    error: null
};

export const getEnrollmentResponses = createAsyncThunk(
    "responses/getResponses",

    async (enrollment_id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/enrollments/${enrollment_id}/responses`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const postEnrollmentResponses = createAsyncThunk(

    "responses/postEnrollmentResponses",

    async (
        {
            enrollment_id,
            answers
        }: {
            enrollment_id: number,
            answers: SaveAnswer[]
        }, { rejectWithValue }) => {

        try {

            const response = await api.post(`/enrollments/${enrollment_id}/responses`, { answers });
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

const enrollmentResponse = createSlice({

    name: "enrollmentResponse",

    initialState,

    reducers: {
        clearEnrollmentResponses: (state) => {
            state.responses = [];
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        builder.addCase(getEnrollmentResponses.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getEnrollmentResponses.fulfilled, (state, action) => {
            state.loading = false;
            state.responses = action.payload;
        })

        builder.addCase(getEnrollmentResponses.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(postEnrollmentResponses.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(postEnrollmentResponses.fulfilled, (state, action) => {
            state.loading = false;
            state.responses = action.payload;
        })

        builder.addCase(postEnrollmentResponses.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })
    }
})

export const {
    clearEnrollmentResponses
} = enrollmentResponse.actions;

export default enrollmentResponse.reducer