import { Router } from "express";

const router = Router();

router.get("/",(req,res)=>{
    res.status(200).json({message:"get all tags"});
});

router.get("/:id",(req,res)=>{
    res.status(200).json({message:"get tag by id"});
});

router.put("/:id",(req,res)=>{
    res.status(200).json({message:"update tag by id"});
});

router.delete("/:id",(req,res)=>{
    res.status(200).json({message:"delete tag by id"});
});

export default router;