import express from "express";
import { addVendor } from "../controllers/vendor.controller.js";

const router = express.Router();

router.post("/add", addVendor);

export default router;
