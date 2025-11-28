import prisma from "../config/prisma.js"; // Import the Prisma client
import bcrypt from "bcryptjs";

const findUserByEmail = (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

const createUserService = async (user) => {
  user.password = bcrypt.hashSync(user.password, 12);
  return prisma.user.create({
    data: user,
    omit: { password: true },
  });
};

const findUserById = (id) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export { findUserByEmail, createUserService, findUserById };
