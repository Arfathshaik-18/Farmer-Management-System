import api from "@/api/axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

//Get Farmers API
export const getFarmers = createAsyncThunk(
    "farmers/getFarmers",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/farmers')

            return response.data.data;

        } catch (err: any) {

            return rejectWithValue(err.response?.data?.message);
        }

    }
);

//Get Farmer API
export const getFarmer = createAsyncThunk(
    "farmers/getUser",

    async (id: number, { rejectWithValue }) => {

        try {
            console.log("Id : ", id)

            const response = await api.get(`/farmers/${id}`)

            return response.data.data

        } catch (error: any) {

            return rejectWithValue(error.response?.data?.message);

        }
    }
)

//Delete Farmer API
export const deleteFarmer = createAsyncThunk(
    "farmers/deleteFarmer",

    async (id: number, { rejectWithValue }) => {
        try {
            const response = await api.delete(`/farmers/${id}`);
            return id;
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

//Add Farmer api
export const addFarmer = createAsyncThunk(
    "farmers/addFarmers",

    async (farmerData: any, { rejectWithValue }) => {

        try {
            const response = await api.post('/farmers', farmerData)

            return response.data.data;
        } catch (err: any) {
            return rejectWithValue({
                status: err.response?.status,
                message: err.response?.data?.message
            });
        }

    }
)

//Update Farmer API
export const updateFarmer = createAsyncThunk(
    "farmers/updateFarmer",

    async ({ id, farmerData }: { id: number, farmerData: any }, { rejectWithValue }) => {

        try {

            const response = await api.put(`/farmers/${id}`, farmerData);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const searchFarmer = createAsyncThunk(
    "searchFarmer/programfarmers",

    async ({
        name, mobile
    }: {
        name?: string;
        mobile?: string;
    }, { rejectWithValue }) => {

        try {
            const params = new URLSearchParams();

            if (name) {
                params.append("name", name)
            }

            if (mobile) {
                params.append("mobile", mobile)
            }

            const response = await api.get(`/farmers/search?${params.toString()}`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue({
                status: err.response?.status,
                message: err.response?.data?.message,
            })
        }
    }
)

export const updateFarmerStatus = createAsyncThunk(
    "farmer/farmerStatus",

    async ({ id, status }: { id: number, status: "Active" | "Inactive" }, { rejectWithValue }) => {

        try {

            const response = await api.patch(`farmers/${id}/status`, status);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

const farmerSlice = createSlice({

    name: "farmers",

    initialState: {
        farmers: [] as any,
        farmer: null as any,
        searchresults: [] as any,
        loading: false,
        error: null
    },

    reducers: {},

    extraReducers: (builder) => {

        builder.addCase(getFarmers.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getFarmers.fulfilled, (state, action) => {
            state.loading = false;
            state.farmers = action.payload;
        })

        builder.addCase(getFarmers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getFarmer.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getFarmer.fulfilled, (state, action) => {
            state.loading = false;
            state.farmer = action.payload;
        })

        builder.addCase(getFarmer.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(addFarmer.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(addFarmer.fulfilled, (state, action) => {
            state.loading = false;
            state.farmers.push(action.payload);
        })

        builder.addCase(addFarmer.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteFarmer.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteFarmer.fulfilled, (state, action) => {
            state.loading = false;
            state.farmers = state.farmers.filter(
                (farmer: any) => farmer.id !== action.payload
            )
        })

        builder.addCase(deleteFarmer.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateFarmer.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateFarmer.fulfilled, (state, action) => {

            state.loading = false;

            const index = state.farmers.findIndex(
                (farmer: any) => farmer.id === action.payload.id
            )

            if (index !== -1) {
                state.farmers[index] = action.payload;
            }

            state.farmer = action.payload;
        })

        builder.addCase(updateFarmer.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(searchFarmer.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(
            searchFarmer.fulfilled, (state, action) => {
                state.loading = false;
                state.farmers = action.payload;
            }
        )

        builder.addCase(searchFarmer.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateFarmerStatus.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateFarmerStatus.fulfilled, (state, action) => {
            state.loading = false;
            const updatedFarmer = action.payload;

            const index = state.farmers.findIndex(
                (farmer : any) => farmer.id === updatedFarmer.id
            );

            if (index !== -1) {
                state.farmers[index] = updatedFarmer;
            }
        })

        builder.addCase(updateFarmerStatus.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

    }
})

export default farmerSlice.reducer;