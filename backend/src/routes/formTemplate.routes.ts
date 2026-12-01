import { Router } from "express";

import { createFormTemplate, getFormTemplate, editFormTemplate } from "../controllers/formTemplate.controller.js";
import { verifyToken, authorizeUserType, authorizeRoles } from "../middleware/auth.middleware.js";
import { UserRole } from "../entity/User.js";

const router = Router();

router.post(`/form-templates/:program_id`,verifyToken, authorizeRoles(UserRole.SUPER_ADMIN),createFormTemplate);
router.get('/programs/:program_id/form-template',verifyToken, authorizeUserType("USER", "TECHNICIAN"), getFormTemplate);
router.put('/form-templates/:id',verifyToken,authorizeUserType("USER"),editFormTemplate);

export default router;