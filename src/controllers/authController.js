import bcrypt from "bcryptjs";
    
import {
  addRefreshTokenToWhitelist,
  findRefreshToken,
  revokeTokens,
} from "../services/authServices.js";
import { findUserByEmail, findUserById } from "../services/userServices.js";
import { generateTokens } from "../utils/jwt.js";
import prisma from "../config/prisma.js";

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json("You must provide an email and a password.");
    }

    const existingUser = await findUserByEmail(email);

    if (!existingUser) {
      return res.status(403).json("Invalid login credentials.");
    }

    const validPassword = await bcrypt.compare(password, existingUser.password);
    if (!validPassword) {
      return res.status(403).json("Invalid login credentials.");
    }

    const { accessToken, refreshToken } = generateTokens(existingUser);

    await addRefreshTokenToWhitelist({ refreshToken, userId: existingUser.id });

    res.json({
      accessToken,
      refreshToken,
    });
  } catch (err) {
    return res.status(500).json("Error Login");
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json("Missing refresh token.");
    }
    const savedRefreshToken = await findRefreshToken(refreshToken);

    if (
      !savedRefreshToken ||
      savedRefreshToken.revoked === true ||
      Date.now() >= savedRefreshToken.expireAt.getTime()
    ) {
      return res.status(401).json("Unauthorized");
    }

    const user = await findUserById(savedRefreshToken.userId);
    if (!user) {
      return res.status(401).json("Unauthorized");
    }

    await deleteRefreshTokenById(savedRefreshToken.id);
    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user);
    await addRefreshTokenToWhitelist({
      refreshToken: newRefreshToken,
      userId: user.id,
    });

    res.json({
      accessToken,
      refreshToken: newRefreshToken,
    });
  } catch (err) {
    next(err);
  }
};

export const revokeRefreshTokens = async (req, res, next) => {
  try {
    const { userId } = req.body;
    await revokeTokens(userId);
    res.json({ message: `Tokens revoked for user with id #${userId}` });
  } catch (err) {
    next(err);
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    console.log({ token });
    console.log("Step 1: token =", token);

    const refreshToken = await findRefreshToken(token);
    console.log({ refreshToken });

    if (!refreshToken) return res.status(404).json({ msg: "invalid token" });
    console.log("Step 2: refreshToken =", refreshToken);

    const user = await findUserById(refreshToken.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    console.log("Step 3: user =", user);

    if (user.isVerifiedEmail) {
      console.log("inide user.isVerifiedEmail");

      return res.json({ message: `User: ${user.id} is already verified.` });
    }
    console.log("Step 4: before updating");

    const userVerified = await prisma.user.update({
      where: { id: user.id },
      data: { isVerifiedEmail: true },
    });
    console.log(userVerified);

    return res.status(201).json({ message: "Email verified successfully" });
  } catch (err) {
    return res.status(500).json(err);
  }
};
