import { Router } from "express";
import { handleUserSignup } from "../controllers/auth.js";

const router = Router()

router.post("/signup",handleUserSignup);

export default router;