import { Router } from "express";
import { authController } from "./auth.controller.js";

const authRouter = Router();

authRouter.post("/signup", authController.signUp);
authRouter.post("/login", authController.logIn);

export default authRouter;
