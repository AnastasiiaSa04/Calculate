import { Router } from "express";
import { updateStock } from "../controllers/inventoryController.js";

const router = Router();
router.post("/updateStock", updateStock);

export default router;
