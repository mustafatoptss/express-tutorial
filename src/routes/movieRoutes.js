import express, { Router } from "express"

const router = Router();

router.get("/hello",(req,res)=>{
    res.json({message:"deneme"})

})

export default router
