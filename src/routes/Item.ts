import { Router } from "express";
import { getAllItems, getItemById } from "../controllers/Items";
import authenticator from "../middleware/authenticator";

const router = Router();

router.get("/", authenticator, getAllItems);
router.get("/:id", authenticator, getItemById);

export default router;
