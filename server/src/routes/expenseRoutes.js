import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { createExpense, getExpenses, getExpense, updateExpense, deleteExpense } from "../controllers/expenseController.js";

const router = Router();
router.use(auth);
router.post("/", createExpense);
router.get("/", getExpenses);
router.get("/:id", getExpense);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);
export default router;
