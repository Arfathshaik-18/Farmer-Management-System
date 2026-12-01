import { Router } from "express";

import { verifyToken, authorizeUserType } from "../middleware/auth.middleware.js";

import { addFarmerToProgram, getProgramFarmersController, getAllEnrollments,getEnrollmentsById, updateEnrollmentStatus, removeFarmer, getMyFarmers, viewMyEnrollments } from "../controllers/programFarmer.controllers.js";

const router = Router();


router.post('/program-farmers',verifyToken,authorizeUserType("TECHNICIAN"),addFarmerToProgram);
router.get('/program-farmers',verifyToken, authorizeUserType("TECHNICIAN","USER"),getAllEnrollments);
router.get('/technicians/my-farmers', verifyToken, authorizeUserType("TECHNICIAN"),getMyFarmers);
router.get('/technicians/enrollments',verifyToken, authorizeUserType("TECHNICIAN"), getEnrollmentsById);
router.get('/program-farmers/enrollment/:id',verifyToken,viewMyEnrollments);
router.get('/program-farmers/:programId',verifyToken,authorizeUserType("TECHNICIAN","USER"),getProgramFarmersController);
router.patch('/program-farmers/:id/status', verifyToken, authorizeUserType("TECHNICIAN"), updateEnrollmentStatus);
router.delete('/program-farmers/:program_id/farmers/:farmer_id',verifyToken,authorizeUserType("TECHNICIAN"),removeFarmer);

export default router;