import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axios";

export const getProgramFarmers = createAsyncThunk(
    "programFarmers/getProgramFarmers",

    async (
        id: number,
        { rejectWithValue }
    ) => {

        try {
            console.log("getProgramFarmers ID:", id);
            console.log("URL:", `/program-farmers/${id}`);

            const response = await api.get(
                `/program-farmers/${id}`
            );

            return response.data.data;

        } catch (err: any) {

            return rejectWithValue({
                status: err.response?.status,
                message:
                    err.response?.data?.message ||
                    "Failed to get enrolled farmers",
            });

        }

    }
);

export const getEnrolledfarmers = createAsyncThunk(
    "farmers/myFarmers",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/technicians/my-farmers');
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

export const getMyEnrollments = createAsyncThunk(
    "enrollments/myEnrollments",

    async (_, { rejectWithValue }) => {
        try {

            const response = await api.get(`/technicians/enrollments`);

            return response.data.data.map((item: any) => ({
                id: item.id,
                famerDBId: item.farmer.id,
                farmerName: item.farmer.fullName,
                farmerId: item.farmer.farmerId,

                programDBId: item.program.id,
                programName: item.program.programName,

                technicianName: item.technician.name,

                enrollmentDate: item.enrollmentDate,
                status: item.enrollmentStatus,
            }));

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getAllEnrollments = createAsyncThunk(
    "programFarmers/getAllEnrollments",

    async (_, { rejectWithValue }) => {

        try {
            const response = await api.get("/program-farmers");
            console.log("Get All Enrollments:", response.data);

            const enrollments = response.data.data.map((item: any) => ({
                id: item.id,

                famerDBId: item.farmer?.id || "",
                farmerName: item.farmer?.fullName || "",
                farmerId: item.farmer?.farmerId || "",

                programDBId: item.program?.id || "",
                programName: item.program?.programName || "",

                technicianName: item.technician?.name || "",

                enrollmentDate: item.enrollmentDate || "",
                status: item.enrollmentStatus || "",

            }));

            return enrollments;

        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || "Failed to fetch enrollments");
        }
    });

export const getEnrollmentById = createAsyncThunk(
    "programFarmers/getEnrollmentById",

    async (
        id: number,
        { rejectWithValue }
    ) => {

        try {

            const response = await api.get(
                `/program-farmers/enrollment/${id}`
            );

            console.log("Enrollment Details:", response.data);

            return response.data.data;

        } catch (err: any) {

            return rejectWithValue({
                status: err.response?.status,
                message:
                    err.response?.data?.message ||
                    "Failed to get enrollment details",
            });
        }
    }
);

export const addProgramFarmer = createAsyncThunk(
    "programFarmers/addProgramFarmer",

    async (
        {
            programId,
            farmerId
        }: {
            programId: number;
            farmerId: number;
        },
        { rejectWithValue }
    ) => {
        try {

            const response = await api.post(
                "/program-farmers",
                {
                    programId,
                    farmerId
                }
            );

            return response.data.data;

        } catch (err: any) {

            return rejectWithValue(
                err.response?.data || {
                    message: "Failed to add farmer"
                }
            );
        }
    }
);

export const removeFarmerFromProgram = createAsyncThunk(
    "programFarmers/deleteFarmer",

    async ({ program_id, farmer_id }: { program_id: number, farmer_id: number }, { rejectWithValue }) => {

        try {
            const response = await api.delete(`/program-farmers/${program_id}/farmers/${farmer_id}`);
            return response.data.data;
        } catch (err: any) {
            return rejectWithValue({
                message: err.response?.data?.message
            })
        }
    }
)

export const updateEnrollmentStatus = createAsyncThunk(
    "updateStatus/enrollmentStatus",

    async ({ id, enrollmentStatus }: { id: number, enrollmentStatus: string }, { rejectWithValue }) => {

        try {

            const response = await api.patch(`program-farmers/${id}/status`, { enrollmentStatus });

            console.log("Status Updated: ", response.data);

            return response.data.data;


        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)


const programFarmerSlice = createSlice({

    name: "programFarmers",

    initialState: {
        programFarmers: [] as any[],
        enrollments: [] as any[],
        enrolledFarmers: [] as any[],
        myEnrollments: [] as any[],
        enrollment: null as any,
        updatesStatus: null as any,
        loading: false,
        error: null as any,
    },

    reducers: {},


    extraReducers: (builder) => {

        builder.addCase(
            getProgramFarmers.pending,
            (state) => {

                state.loading = true;
                state.error = null;

            }
        );

        builder.addCase(
            getProgramFarmers.fulfilled,
            (state, action) => {

                state.loading = false;

                state.programFarmers =
                    action.payload;

            }
        );

        builder.addCase(
            getProgramFarmers.rejected,
            (state, action) => {

                state.loading = false;

                state.error = action.payload;

            }
        );

        builder.addCase(
            addProgramFarmer.pending,
            (state) => {

                state.loading = true;
                state.error = null;

            }
        );

        builder.addCase(
            addProgramFarmer.fulfilled,
            (state, action) => {

                state.loading = false;

                state.programFarmers.push(
                    action.payload
                );

            }
        );

        builder.addCase(
            addProgramFarmer.rejected,
            (state, action) => {

                state.loading = false;

                state.error = action.payload;

            }
        );

        builder.addCase(getEnrollmentById.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getEnrollmentById.fulfilled, (state, action) => {
            state.loading = false;
            state.enrollment = action.payload;
        })

        builder.addCase(getEnrollmentById.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(removeFarmerFromProgram.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(
            removeFarmerFromProgram.fulfilled,
            (state) => {
                state.loading = false;
            }
        )

        builder.addCase(removeFarmerFromProgram.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getAllEnrollments.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getAllEnrollments.fulfilled, (state, action) => {
            state.loading = false;
            state.enrollments = action.payload;
        })

        builder.addCase(getAllEnrollments.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateEnrollmentStatus.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateEnrollmentStatus.fulfilled, (state, action) => {
            state.loading = false;

            const updatedEnrollment = action.payload;

            state.updatesStatus = updatedEnrollment;

            const index = state.enrollments.findIndex(
                (enrollment: any) => enrollment.id === updatedEnrollment.id);

            if (index !== -1) {
                state.enrollments[index].status = updatedEnrollment.enrollmentStatus;
            }

        })

        builder.addCase(updateEnrollmentStatus.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getEnrolledfarmers.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getEnrolledfarmers.fulfilled, (state, action) => {
            state.loading = false;

            state.enrolledFarmers = action.payload;
        })

        builder.addCase(getEnrolledfarmers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getMyEnrollments.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getMyEnrollments.fulfilled, (state, action) => {
            state.loading = false;
            state.enrollments = action.payload;
        })

        builder.addCase(getMyEnrollments.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

    }

});


export default programFarmerSlice.reducer;