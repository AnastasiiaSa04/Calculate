import { Router } from "express";
import { displayId } from "../controllers/idController.js";

const router = Router();
router.post("/displayId", displayId);

export default router;
