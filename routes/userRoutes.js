const express=require('express')
const { register,login,checkUser } = require('../controller/userController.jsx')

const router =express.Router()

router.post('/register',register)
router.post('/login',login)
router.get('/check',checkUser)

module.exports=router;
