import {Router} from "express"
import { sayHello } from "./userService.js"; 
const router =Router()
router.get("/text",async(req,res,next)=>{
    const data=req.query.name;
    const dat=await sayHello(data);
    res.json({
        msg:dat
    })
})

export default router;