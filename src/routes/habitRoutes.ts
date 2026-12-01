import { Router } from "express";

const router = Router();

router.get("/",(req,res)=>{
    res.status(200).json({message:"get all habits"});
});

router.get("/:id",(req,res)=>{
    res.status(200).json({message:"get habit by id"});
});

router.post("/",(req,res)=>{
    res.status(200).json({message:"create a new habit"});
});

router.put("/:id",(req,res)=>{
    res.status(200).json({message:"update habit by id"});
});

router.delete("/:id",(req,res)=>{
    res.status(200).json({message:"delete habit by id"});
});

router.post("/:id/complete",(req,res)=>{
    res.status(200).json({message:"complete habit by id"});
});

export default router;