import { Router } from "express";

import { createOption, getOptions, updateOption, deleteOption, assignChildQuestionController } from "../controllers/questionOption.controller.js";
import { authorizeUserType, verifyToken } from "../middleware/auth.middleware.js";

const router = Router()

router.post('/questions/:question_id/options',verifyToken,authorizeUserType("USER"), createOption);
router.get('/questions/:question_id/options',verifyToken, authorizeUserType("USER","TECHNICIAN"),getOptions);
router.put('/question-options/:id',verifyToken, authorizeUserType("USER"),updateOption);
router.delete('/question-options/:id',verifyToken, authorizeUserType("USER"),deleteOption);
router.patch(
    "/question-options/:id/child-question",
    verifyToken,
    authorizeUserType("USER"),
    assignChildQuestionController
);

export default router