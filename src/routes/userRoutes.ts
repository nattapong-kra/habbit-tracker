import { Router } from "express";

const router = Router();

router.get("/",(req,res)=>{
    res.status(200).json({message:"get all users"});
});

router.get("/:id",(req,res)=>{
    res.status(200).json({message:"get user by id"});
});

router.put("/:id",(req,res)=>{
    res.status(200).json({message:"update user by id"});
});

router.delete("/:id",(req,res)=>{
    res.status(200).json({message:"delete user by id"});
});

export default router;