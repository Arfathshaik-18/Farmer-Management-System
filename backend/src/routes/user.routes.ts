import { Router } from "express";
import { 
    createUser, 
    getUsers, 
    getFieldOfficersCount,
    getUser, 
    deleteUser, 
    updateUser, 
    getDeletedUsers 
} from "../controllers/user.controller.js";

import { verifyToken, authorizeRoles } from "../middleware/auth.middleware.js";
import { UserRole } from "../entity/User.js";

const router = Router();

router.post('/users',verifyToken,authorizeRoles(UserRole.SUPER_ADMIN), createUser); 
router.get('/users/deleted',verifyToken,authorizeRoles(UserRole.SUPER_ADMIN),getDeletedUsers);
router.get('/users',verifyToken,authorizeRoles(UserRole.SUPER_ADMIN) ,getUsers);
router.get('/users/:id',verifyToken,authorizeRoles(UserRole.SUPER_ADMIN),getUser);
router.delete('/users/:id',verifyToken,authorizeRoles(UserRole.SUPER_ADMIN),deleteUser);
router.put('/users/:id',verifyToken,authorizeRoles(UserRole.SUPER_ADMIN),updateUser);

export default router;