import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axios";

export const getPrograms = createAsyncThunk(
    "programs/getPrograms",

    async (_ , { rejectWithValue }) => {

        try {

            const response = await api.get('/programs')

            return response.data.data

        } catch (error : any) {

            return rejectWithValue(error.response?.data?.message);
        }
    }
)

//Get Program API
export const getProgram = createAsyncThunk(
    "programs/getProgram",

    async (id : number , {rejectWithValue}) => {
        try {
            const response = await api.get(`programs/${id}`)
            return response.data.data
        } catch (err : any) {
            return rejectWithValue({
                status : err.response?.status,
                message : err.response?.data?.message,
            })
        }
    }
)

//Add Program APi
export const addProgram = createAsyncThunk(
  "programs/addProgram",

  async (programData: any, { rejectWithValue }) => {

    try {
      const response = await api.post(
        "/programs",
        programData ,
      );

      return response.data.data;

    } catch (error: any) {

      return rejectWithValue(
        error.response?.data?.message || "Failed to add program"
      );
    }
  }
);

//Delete Program Api
export const deleteProgram = createAsyncThunk(
    "programs/deletePrograms",

    async (id : number, {rejectWithValue}) => {
        try {
            const response = await api.delete(`/programs/${id}`);
            return id;
        } catch (err : any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

//Updare Program API
export const updateProgram = createAsyncThunk(
    "programs/updateProgram",

    async ({id, programData} : {id : number, programData : any}, {rejectWithValue}) => {

        try {

            const response = await api.put(`/program/${id}`, programData);
            return response.data.data;

        } catch (err : any) {
            return rejectWithValue({
                status : err.response?.status,
                message : err.response?.data?.message
        });
        }
    }
)

const programSlice = createSlice({

    name : "programs",

    initialState : {
        programs : [] as any,
        program : null as any,
        loading : false,
        error : null
    },

    reducers : {},
    
    extraReducers : (builder) => {

        builder.addCase(getPrograms.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getPrograms.fulfilled, (state, action) => {
            state.loading = false;
            state.programs = action.payload;
        })

        builder.addCase(getPrograms.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getProgram.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getProgram.fulfilled, (state, action) => {
            state.loading = false;
            state.program = action.payload;
        })

        builder.addCase(getProgram.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(addProgram.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(addProgram.fulfilled, (state, action) => {
            state.loading = false;
            state.programs.push(action.payload);
        })

        builder.addCase(addProgram.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteProgram.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteProgram.fulfilled, (state, action) => {
            state.loading = false;
            state.programs = state.programs.filter(
                (program : any) => program.id !== action.payload
            )
        })

        builder.addCase(deleteProgram.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateProgram.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateProgram.fulfilled, (state, action) => {

            const index = state.programs.findIndex(
                (program : any) => program.id === action.payload.id
            )

            if (index !== -1) {
                state.programs[index] = action.payload;
            }

            state.program = action.payload;

        })

        builder.addCase(updateProgram.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })
    }
})

export default programSlice.reducer;