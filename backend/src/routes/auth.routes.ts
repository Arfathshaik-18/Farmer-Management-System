import { Router } from "express";

import { loginUser, changePasswordController } from "../controllers/auth.controller.js";

import { verifyToken } from "../middleware/auth.middleware.js";


const router = Router();

router.post('/auth/login',loginUser);

router.put(
    "/auth/change-password",
    verifyToken,
    changePasswordController
);

export default router;