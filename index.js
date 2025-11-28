import express from "express";
import {
  userRouter,
  productRouter,
  orderRouter,
} from "./src/routes/indexRouter.js";
import authRouter from "./src/routes/authRoute.js";

const app = express();
app.use(express.json());

const PORT = 5000;

app.use("/api/v1", userRouter);
app.use("/api/v1", productRouter);
app.use("/api/v1", orderRouter);
app.use("/api/v1", authRouter);


app.listen(PORT, () => {
  console.log("Server is runing // localhost:5000");
});
