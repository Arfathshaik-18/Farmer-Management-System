import { Router } from "express";
import { authorizeUserType, verifyToken } from "../middleware/auth.middleware.js";
import { createFormQuestion, getFormQuestions, updateFormQuestion, deleteFormQuestion } from "../controllers/formQuestion.controller.js";

const router = Router();

router.post('/form-questions',verifyToken,authorizeUserType("USER"),createFormQuestion);
router.get('/form-templates/:formTemplateId/form-questions',verifyToken,authorizeUserType("USER","TECHNICIAN"),getFormQuestions);
router.put('/form-questions/:id',verifyToken, authorizeUserType("USER"),updateFormQuestion);
router.delete('/form-questions/:id',verifyToken,authorizeUserType("USER"),deleteFormQuestion);

export default router;