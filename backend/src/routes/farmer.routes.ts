import { Router } from "express";

import { verifyToken, authorizeUserType } from "../middleware/auth.middleware.js";

import {
    createFarmer,
    getFarmers,
    getFarmer,
    deleteFarmer,
    updateFarmer,
    searchFarmer,
    getDeletedFarmers,
    updateStatus
} from "../controllers/farmer.controller.js";


const router = Router();

router.post('/farmers', verifyToken, authorizeUserType("USER"), createFarmer);
router.get('/farmers', verifyToken, authorizeUserType("TECHNICIAN", "USER"), getFarmers);
router.get('/farmers/deleted', verifyToken, authorizeUserType("USER"), getDeletedFarmers);
router.get('/farmers/search', verifyToken, authorizeUserType("USER"), searchFarmer);
router.get('/farmers/:id', verifyToken, authorizeUserType("USER"), getFarmer);
router.delete('/farmers/:id', verifyToken, authorizeUserType("USER"), deleteFarmer);
router.put('/farmers/:id', verifyToken, authorizeUserType("USER"), updateFarmer);
router.patch('/farmers/:id/status', updateStatus);


export default router;