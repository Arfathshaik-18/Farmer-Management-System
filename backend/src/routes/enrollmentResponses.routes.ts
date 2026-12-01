import { Router } from "express";
import { saveAnswer, getResponses } from "../controllers/enrollmentResponses.controller.js";
import { authorizeUserType, verifyToken } from "../middleware/auth.middleware.js";

const router = Router()

router.post(`/enrollments/:enrollment_id/responses`,verifyToken, authorizeUserType("TECHNICIAN"), saveAnswer);
router.get(`/enrollments/:enrollment_id/responses`, verifyToken, authorizeUserType("TECHNICIAN","USER"), getResponses);

export default router;