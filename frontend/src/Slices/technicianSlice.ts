import api from "@/api/axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const getTechnicians = createAsyncThunk(

    "technicians/getTechnicians",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/technicians');
            console.log("GET TECHNICIANS RESPONSE:", response.data);

            return response.data.data;

        } catch (err: any) {

            console.error("GET TECHNICIANS ERROR:", err.response?.data);
            return rejectWithValue(err.response?.data?.message)

        }
    }
)

export const getTechnician = createAsyncThunk(
    "technician/getTechnician",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/technicians/${id}`)
            return response.data.data

        } catch (err: any) {

            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateTechnician = createAsyncThunk(
    "technician/updateTechnician",

    async ({ id, technicianData }: { id: number, technicianData: any }, { rejectWithValue }) => {

        try {

            const response = await api.put(`/technicians/${id}`, technicianData);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.message?.data?.response);
        }
    }
)

export const addTechnician = createAsyncThunk(
    "technician/addTechnician",

    async (technicianData: any, { rejectWithValue }) => {

        try {
            const response = await api.post('/technicians', technicianData);
            return response.data.data;
        } catch (err: any) {
            return rejectWithValue(err.message?.data?.response)
        }
    }
)

export const deleteTechnician = createAsyncThunk(
    "technician/deleteTechnician",

    async (id: number, { rejectWithValue }) => {
        try {
            const response = await api.delete(`/technicians/${id}`)
            return id
        } catch (err: any) {
            return rejectWithValue(err.message?.data?.response)
        }
    }
)

export const searchTechnician = createAsyncThunk(
    "technician/searchTechnician",

    async ({name, email, phoneNumber} : {name ?: string, email? : string, phoneNumber? : string}, {rejectWithValue}) => {
        try {

            const params = new URLSearchParams();

            if (name) {
                params.append("name", name)
            }

            if (email) {
                params.append("email", email)
            }

            if (phoneNumber) {
                params.append("phoneNumber",phoneNumber)
            }

            const response = await api.get(`technicians/search?${params.toString()}`)
            return response.data.data;

        } catch (err : any) {
            return rejectWithValue(err.message?.data?.response);
        }
    }
)

const technicianSlice = createSlice({
    name: "technicians",

    initialState: {
        technicians: [] as any,
        technician: null as any,
        searchResults : [] as any,
        loading: false,
        error: null
    },

    reducers: {},

    extraReducers: (builder) => {

        builder.addCase(getTechnicians.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getTechnicians.fulfilled, (state, action) => {
            state.loading = false,
                state.technicians = action.payload
        })

        builder.addCase(getTechnicians.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getTechnician.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getTechnician.fulfilled, (state, action) => {
            state.loading = false;
            state.technician = action.payload;
        })

        builder.addCase(getTechnician.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateTechnician.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateTechnician.fulfilled, (state, action) => {

            state.loading = false;

            const index = state.technicians.findIndex(
                (user: any) => user.id === action.payload.id
            );

            if (index !== -1) {
                state.technicians[index] = action.payload;
            }

            state.technician = action.payload;
        })

        builder.addCase(updateTechnician.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(addTechnician.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(addTechnician.fulfilled, (state, action) => {
            state.loading = false;
            state.technicians.push(action.payload);
        })

        builder.addCase(addTechnician.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteTechnician.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteTechnician.fulfilled, (state, action) => {
            state.loading = false;
            state.technicians = state.technicians.filter(
                (technician: any) => technician.id !== action.payload
            )
        })

        builder.addCase(deleteTechnician.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(searchTechnician.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(searchTechnician.fulfilled, (state, action) => {
            state.loading = false;
            state.technicians = action.payload;
        })

        builder.addCase(searchTechnician.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })
    }
})

export default technicianSlice.reducer;