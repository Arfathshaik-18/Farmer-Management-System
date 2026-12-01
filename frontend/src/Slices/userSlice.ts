import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axios";

//Get Users API
export const getUsers = createAsyncThunk(
    "users/getUsers",

    async (_, { rejectWithValue }) => {

        try {
            const response = await api.get("/users");

            return response.data.data;


        } catch (err: any) {

            return rejectWithValue(err.response?.data?.message);
        }
    }
);

//Get User API
export const getUser = createAsyncThunk(
    "users/getUser",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/users/${id}`)

            return response.data.data

        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message);

        }
    }
)

//Delete User 
export const deleteUser = createAsyncThunk(
    "users/deleteUsers",

    async (id: number, { rejectWithValue }) => {

        try {
            const response = await api.delete(`/users/${id}`)
            return id

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

//Get FieldOfficers Count API
export const getOfficersCount = createAsyncThunk(
    "count/getCount",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/count')

            return response.data.data;

        } catch (err: any) {

            return rejectWithValue(err.response?.data?.message);
        }

    }
)

//Add new user
export const addUser = createAsyncThunk(
    "users/addUsers",

    async (userData: any, { rejectWithValue }) => {

        try {

            const response = await api.post('/users', userData)

            return response.data.data

        } catch (err: any) {

            return rejectWithValue({
                status: err.response?.status,
                message: err.response?.data?.message
            });
        }
    }
)

//Update User Details API
export const updateUser = createAsyncThunk(
    "users/updateUser",

    async ({ id, userData }: { id: number, userData: any }, { rejectWithValue }) => {

        try {
            const response = await api.put(`/users/${id}`, userData);

            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

const userSlice = createSlice({

    name: "users",

    initialState: {
        users: [] as any[],
        user: null as any,
        count: [],
        loading: false,
        error: null
    },

    reducers: {},

    extraReducers: (builder) => {

        builder.addCase(getUsers.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getUsers.fulfilled, (state, action) => {
            state.loading = false;
            state.users = action.payload;
        })

        builder.addCase(getUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getOfficersCount.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getOfficersCount.fulfilled, (state, action) => {
            state.loading = false;
            state.count = action.payload;
        })

        builder.addCase(getOfficersCount.rejected, (state, action) => {
            state.loading = true;
            state.error = action.payload as any;
        })

        builder.addCase(getUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getUser.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
        })

        builder.addCase(getUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(addUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(addUser.fulfilled, (state, action) => {
            state.loading = false;
            state.users.push(action.payload);
        })

        builder.addCase(addUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteUser.fulfilled, (state, action) => {
            state.loading = false;
            state.users = state.users.filter(
                (user: any) => user.id !== action.payload
            )
        })

        builder.addCase(deleteUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateUser.fulfilled, (state, action) => {
            const index = state.users.findIndex(
                (user: any) => user.id === action.payload.id
            );

            if (index !== -1) {
                state.users[index] = action.payload;
            }

            state.user = action.payload;
        })

        builder.addCase(updateUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })
    }
})

export default userSlice.reducer;