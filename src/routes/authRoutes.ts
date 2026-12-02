import { Router } from "express";
import { validateBody } from "../middleware/validation.ts";
import { insertUserSchema } from "../db/validation.ts";
import { register , login } from "../controller/authController.ts";
import { z } from "zod";

const loginSchema = z.object({
    email: z.email('Invalid email'),
    password: z.string().min(1, 'Password is required'),
  })

const router = Router();

router.post("/register",validateBody(insertUserSchema),register);

router.post("/login",validateBody(loginSchema),login);

export default router;