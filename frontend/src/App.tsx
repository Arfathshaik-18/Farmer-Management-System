import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ChangePassword from "./pages/ChangePassword";
import Layout from './components/Layout';
import Home from './pages/Home';
import Users from './pages/Users';
import Farmers from './pages/Farmers';
import Programs from "./pages/Programs";
import UserDetails from "./pages/userDetail";
import FarmerDetails from "./pages/FarmerDetail";
import AddUser from "./pages/AddUser";
import AddFarmer from "./pages/AddFarmer";
import AddProgram from "./pages/AddProgram";
import UpdateUser from "./pages/UpdateUser";
import UpdateFarmer from "./pages/UpdateFarmer";
import UpdateProgram from "./pages/UpdateProgram";
import AccessDenied from "./pages/AccessDenied";
import ProgramFarmer from "./pages/ProgramFarmer";
import Technicians from "./pages/Technicians";
import TechnicianDetails from "./pages/TechnicianDetails";
import UpdateTechnician from "./pages/UpdateTechnician";
import AddTechnician from "./pages/AddTechnician";
import Enrollments from "./pages/Enrollments";
import EnrollFarmer from "./pages/EnrollFarmer";
import FormTemplate from "./pages/FormTemplate";
import MyFarmers from "./pages/MyFarmers";
import EnrollmentDetails from "./pages/EnrollmentDetails";
import EnrollmentForm from "./pages/EnrollmentForm";
import EnrollmentResponses from "./pages/EnrollmentResponses";

import { Toaster } from "./components/ui/sonner";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route element={< Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path='/users' element={<Users />} />
          <Route path='/user/:id' element={< UserDetails />} />
          <Route path="/farmers" element={<Farmers />} />
          <Route path="/farmers/:id" element={<FarmerDetails />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/addUser" element={<AddUser />} />
          <Route path="/addFarmer" element={<AddFarmer />} />
          <Route path="/addProgram" element={<AddProgram />} />
          <Route path='/updateUser/:id' element={<UpdateUser />} />
          <Route path='/updateFarmer/:id' element={<UpdateFarmer />} />
          <Route path='/updateProgram/:id' element={<UpdateProgram />} />
          <Route path="/accessDenied" element={<AccessDenied />}  />
          <Route path="/program-farmer/:id" element={<ProgramFarmer />}  />
          <Route path="/technicians" element={<Technicians />} />
          <Route path="/technicians/:id" element={<TechnicianDetails />} />
          <Route path="/updateTechnician/:id" element={<UpdateTechnician />} />
          <Route path="/addTechnician" element={<AddTechnician />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/enrollFarmer" element={<EnrollFarmer />} />
          <Route path="/programs/:program_id/form-template" element={<FormTemplate />} />
          <Route path="/technicians/my-farmers" element={<MyFarmers />} />
          <Route path='/program-farmers/enrollment/:id' element={<EnrollmentDetails />} />
          <Route path="/enrollments/:id/form" element={<EnrollmentForm />} />
          <Route path="/enrollment-responses/:id" element={<EnrollmentResponses />} />

        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  )
}

export default App