import express from "express";
import {
  getOrders,
  getOrderById,
  insertManyOrder,
  updateOrder,
  deleteOrder,
  addProductsToOrder,
} from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.get("/orders", getOrders);
orderRouter.get("/orders/:id", getOrderById);
orderRouter.post("/orders/addProdToOrder", addProductsToOrder);
orderRouter.post("/orders/many", insertManyOrder);
orderRouter.put("/orders/:id", updateOrder);
orderRouter.delete("/orders/:id", deleteOrder);

export { orderRouter };
