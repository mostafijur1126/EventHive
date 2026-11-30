import { RequestHandler } from "express";

import { authService } from "./auth.service.js";

const signUp: RequestHandler = async (req, res, next) => {
  try {
    const result = await authService.signUpUserIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Somthing went wrong",
      data: error,
    });
  }
};

const logIn: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await authService.logInUserFromDB(email, password);

    res.status(201).json({
      success: true,
      message: "Login successful",
      data: { token, user },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Somthing went wrong",
      data: error,
    });
  }
};

export const authController = {
  signUp,
  logIn,
};
