import { Router } from "express";
import { validateBody } from "../middleware/validation.ts";
import { insertUserSchema } from "../db/validation.ts";
import { register } from "../controller/authController.ts";

const router = Router();

router.post("/register",validateBody(insertUserSchema),register);

router.post("/login",(req,res)=>{
    res.status(200).json({message:"Login route"});
});

export default router;