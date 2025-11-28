import express from "express";
import {
  getUsers,
  getUserById,
  insertUser,
  insertManyUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.get("/users", getUsers);
userRouter.get("/users/:id", getUserById);
userRouter.post("/users", insertUser);
userRouter.post("/users/many", insertManyUser);
userRouter.put("/users/:id", updateUser);
userRouter.delete("/users/:id", deleteUser);

export { userRouter };
