import { Router } from "express";

const router = Router();

router.post("/register",(req,res)=>{
    res.status(200).json({message:"Register route"});
});

router.post("/login",(req,res)=>{
    res.status(200).json({message:"Login route"});
});

export default router;