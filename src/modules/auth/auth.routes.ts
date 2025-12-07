import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

router.post("/signup", authController.signup);
router.get("/signin", authController.signin);

export const authRouter = router;
