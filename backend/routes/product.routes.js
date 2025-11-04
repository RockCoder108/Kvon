import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
} from "../controllers/product.controller.js";
import verifyToken from "../middleware/auth.middleware.js";
import verifyAdmin from "../middleware/admin.middleware.js"; 

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", verifyToken, verifyAdmin, createProduct);

export default router;
