const express = require('express')
const authMiddleware = require("../middleware/authMiddleware.js")
const router = express.Router()

router.get('/all-question', authMiddleware,(req,res)=>{
    res.send("all questions")
})


module.exports=router;