import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../Slices/authSlice"
import userReducer from '../Slices/userSlice'
import farmerReducer from '../Slices/farmerSlice'
import programReducer from '../Slices/programSlice'
import programFarmerReducer from '../Slices/programFarmerSlice'
import technicianReducer from '../Slices/technicianSlice'
import formTemplateReducer from '../Slices/formTemplateSlice'
import enrollmentResponseReducer from '../Slices/enrollmentResponseSlice'

const store = configureStore({
    reducer: {
        auth : authReducer,
        users : userReducer,
        farmers : farmerReducer,
        programs : programReducer,
        technicians : technicianReducer,
        programFarmers : programFarmerReducer,
        formTemplate : formTemplateReducer,
        enrollmentResponse : enrollmentResponseReducer
    },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;