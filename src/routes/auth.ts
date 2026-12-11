import { Router } from "express";
import { handleUserSignup,handleUsersLogin } from "../controllers/auth.js";

const router = Router()

router.post("/signup",handleUserSignup);
router.post("/login",handleUsersLogin);

export default router;