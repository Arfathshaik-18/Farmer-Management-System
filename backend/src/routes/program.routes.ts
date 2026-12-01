import { Router } from "express";

import { verifyToken, authorizeRoles, authorizeUserType } from "../middleware/auth.middleware.js";
import { UserRole } from "../entity/User.js";

import {
    createProgram,
    getPrograms,
    getProgram,
    deleteProgram,
    updateProgram,
    getDeletedPrograms
} from "../controllers/program.controller.js";

const router = Router();

router.post('/programs', verifyToken, authorizeUserType("USER"), createProgram);
router.get('/programs', verifyToken, authorizeUserType("USER", "TECHNICIAN"), getPrograms);
router.get('/programs/deleted', verifyToken, authorizeUserType("USER"), getDeletedPrograms);
router.get('/programs/:id', verifyToken, authorizeUserType("USER", "TECHNICIAN"), getProgram);
router.delete('/programs/:id', verifyToken, authorizeUserType("USER"), deleteProgram);
router.put('/program/:id', verifyToken, authorizeUserType("USER"), updateProgram);

export default router;