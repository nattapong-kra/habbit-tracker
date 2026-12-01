import { Router } from "express";
import { validateBody } from "../middleware/validation.ts";
import { insertUserSchema } from "../db/validation.ts";

const router = Router();

router.post("/register",validateBody(insertUserSchema),(req,res)=>{
    res.status(200).json({message:"Register route"});
});

router.post("/login",(req,res)=>{
    res.status(200).json({message:"Login route"});
});

export default router;