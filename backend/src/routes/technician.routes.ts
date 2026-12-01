import { Router } from "express";
import { verifyToken, authorizeUserType } from "../middleware/auth.middleware.js";
import { createTechnician, getTechnicians, getTechnician, deleteTechnician, updateTechnician, searchTechnician } from "../controllers/technician.controllers.js";

const router = Router();

router.use(
    verifyToken,
    authorizeUserType("USER", "TECHNICIAN")
)

router.post('/technicians', verifyToken,authorizeUserType("USER"), createTechnician);
router.get('/technicians', verifyToken, authorizeUserType("USER"), getTechnicians);
router.get('/technicians/search', verifyToken, authorizeUserType("USER"), searchTechnician);
router.get('/technicians/:id', verifyToken, authorizeUserType("USER"),getTechnician);
router.delete('/technicians/:id', verifyToken, authorizeUserType("USER"), deleteTechnician);
router.put('/technicians/:id', verifyToken, authorizeUserType("USER"), updateTechnician);

export default router;