import { Router } from "express";
import { z } from "zod";
import { validateBody } from "../middleware/validation.ts";
import { validateParams } from "../middleware/validation.ts";
import { authenticateToken } from "../middleware/auth.ts";
import { createHabit, getUserHabits, getHabitById, updateHabit } from "../controller/habitcontroller.ts";

//req.body validation middleware
const createHabitSchema = z.object({
  name: z.string().min(1).max(100),
  //description: z.string().optional(),
  frequency: z.string().min(1).max(20),
  targetCount: z.number().int().positive().optional(),
  //tagIds: z.array(z.uuid()).optional(),
});

const completeParamsSchema = z.object({
  id: z.string().max(3),
});

const uuidSchema = z.object({
  id: z.uuid('Invalid habit ID format'),
})

const router = Router();

router.use(authenticateToken);

router.get("/", getUserHabits);

router.get("/:id",validateParams(uuidSchema),getHabitById);

router.post("/", validateBody(createHabitSchema),createHabit);

router.put("/:id",validateParams(uuidSchema),updateHabit);

router.delete("/:id",validateParams(uuidSchema), (req, res) => {
  res.status(200).json({ message: "delete habit by id" });
});

router.patch("/:id",validateParams(uuidSchema),updateHabit);

router.post(
  "/:id/complete",
  validateParams(completeParamsSchema),
  validateBody(createHabitSchema),
  (req, res) => {
    res.status(200).json({ message: "complete habit by id" });
  },
);

export default router;
