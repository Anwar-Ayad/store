import express from "express";
import {
  getProducts,
  getProductById,
  insertProduct,
  insertManyProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.get("/products", getProducts);
productRouter.get("/products/:id", getProductById);
productRouter.post("/products", insertProduct);
productRouter.post("/products/many", insertManyProduct);
productRouter.put("/products/:id", updateProduct);
productRouter.delete("/products/:id", deleteProduct);

export { productRouter };
