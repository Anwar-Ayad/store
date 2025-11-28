import prisma from "../config/prisma.js"; // Import the Prisma client
import { addRefreshTokenToWhitelist } from "../services/authServices.js";
import { generateTokens } from "../utils/jwt.js";
import {
  createUserService,
  findUserByEmail,
} from "../services/userServices.js";
import nodemailer from "nodemailer";

const emailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NODEMAILER_GMAIL_ADRESS,
    pass: process.env.NODEMAILER_GMAIL_PASSWORD,
  },
});

// usersControllers
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    console.error("Error fetching user: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// REGISTER
export const insertUser = async (req, res) => {
  const { nom, email, password, adress } = req.body;

  try {
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return res.status(400).json("Email already in user.");
    }

    const newUser = await createUserService({ nom, email, password, adress });

    const { accessToken, refreshToken } = generateTokens(newUser);
    await addRefreshTokenToWhitelist({ refreshToken, userId: newUser.id });

    const verificationUrl = `http://localhost:5000/api/v1/verify-email?token=${refreshToken}`;
    const mailOptions = {
      from: process.env.NODEMAILER_GMAIL_ADRESS,
      to: newUser.email,
      subject: "Verify Your Email",
      html: `Please click the following link to verify your email: <a href="${verificationUrl}">Validate Email</a>`,
    };

    res.status(201).json({
      newUser,
      accessToken,
      refreshToken,
      message: "Registration successful, please verify your email.",
    });
    await emailTransporter.sendMail(mailOptions);
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const insertManyUser = async (req, res) => {
  const usersList = req.body;

  try {
    const newUsersList = await prisma.user.createManyAndReturn({
      data: usersList,
    });
    res.status(201).json(newUsersList);
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { nom, email, password, adress } = req.body;
  try {
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { nom, email, password, adress },
    });
    res.status(200).json(updatedUser);
  } catch (err) {
    console.error("Error updating user: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedUser = await prisma.user.delete({
      where: { id: parseInt(id) },
    });

    console.log(deletedUser);

    if (!deletedUser) {
      res.send("404 User not found !");
    } else {
      console.log(deletedUser);

      res.send("Deleted Successfully!");
    }
  } catch (err) {
    console.error("Error deleting user: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
