import { Router } from "express";
import { getMyProfile, loginUser, registerAdmin, registerUser } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/role";
import { Role } from "../models/user.model";

const router = Router()

//register (only USER) - public
router.post("/register",registerUser)
router.post("/login",loginUser)
router.post("/register/admin",registerAdmin,authenticate,requireRole(Role.ADMIN),registerAdmin)
//private tiyagnna ona middleware walata authenticate set karaganna
router.get("/me",authenticate,getMyProfile)
//register(only user) - public 
//login  - public 
//register (ADMIN) - Admin only
//me - Admin or User both ()
export default router