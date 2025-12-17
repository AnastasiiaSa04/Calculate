import { Router } from "express";
import { filterOrdersByStatus } from "../controllers/ordersController.js";

const router = Router();
router.get("/orders/:status", filterOrdersByStatus);

export default router;
