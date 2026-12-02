import { Router } from "express";
import { z } from "zod";
import { validateBody } from "../middleware/validation.ts";
import { validateParams } from "../middleware/validation.ts";
import { authenticateToken } from "../middleware/auth.ts";

//req.body validation middleware
const createHabitSchema = z.object({
  name: z.string().min(1),
});

const completeParamsSchema = z.object({
  id: z.string().max(3),
});

const router = Router();

router.use(authenticateToken);

router.get("/", (req, res) => {
  res.status(200).json({ message: "get all habits" });
});

router.get("/:id", (req, res) => {
  res.status(200).json({ message: "get habit by id" });
});

router.post("/", validateBody(createHabitSchema), (req, res) => {
  res.status(200).json({ message: "create a new habit" });
});

router.put("/:id", (req, res) => {
  res.status(200).json({ message: "update habit by id" });
});

router.delete("/:id", (req, res) => {
  res.status(200).json({ message: "delete habit by id" });
});

router.post(
  "/:id/complete",
  validateParams(completeParamsSchema),
  validateBody(createHabitSchema),
  (req, res) => {
    res.status(200).json({ message: "complete habit by id" });
  },
);

export default router;
