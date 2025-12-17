import { Router } from "express";
import { calculateTotal } from "../controllers/calculateController.js";

const router = Router();
router.post("/calculateTotal", calculateTotal);

export default router;
