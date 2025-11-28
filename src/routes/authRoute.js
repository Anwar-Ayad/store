import express from "express";
import { insertUser } from "../controllers/userController.js";
import {
  loginUser,
  refreshToken,
  revokeRefreshTokens,
  verifyEmail,
} from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/register", insertUser);

authRouter.post("/login", loginUser);

authRouter.post("/refreshToken", refreshToken);

authRouter.get("/verify-email", verifyEmail);

// This endpoint is only for demo purpose.
// Move this logic where you need to revoke the tokens( for ex, on password reset)
authRouter.post("/revokeRefreshTokens", revokeRefreshTokens);

export default authRouter;
